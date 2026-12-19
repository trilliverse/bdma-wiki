"""严格构建 Wiki，离线检查站内链接、课程清单和页面索引。"""

import json
import logging
import os
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

from mkdocs.commands.build import build
from mkdocs.config import load_config
from mkdocs.structure.files import get_files


class Page(HTMLParser):
    def __init__(self, html, source):
        super().__init__()
        self.source = source
        self.ids = set()
        self.links = []
        self.groups = {}
        self.section = None
        self.row = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "a" and "name" in attrs:
            self.ids.add(attrs["name"])
        if tag == "h2":
            self.section = attrs.get("id")
        if tag == "li" and self.section:
            self.row = []
            self.groups.setdefault(self.section, []).append(self.row)
        if tag in {"a", "link", "img", "script", "source", "video", "audio"}:
            url = attrs.get("href") or attrs.get("src")
            if url:
                self.links.append((self.getpos()[0], url))
                if self.row is not None:
                    self.row.append(urljoin(self.source, url))

    def handle_endtag(self, tag):
        if tag == "li":
            self.row = None
        if tag == "article":
            self.section = None

    def handle_data(self, data):
        if self.row is not None and data.strip():
            self.row.append(data.strip())


def check_site(config):
    root = Path(config.site_dir)
    base = urlsplit(config.site_url)
    files = {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    pages = {}
    for name in sorted(files):
        if name.endswith(".html"):
            source = urljoin(config.site_url, name.removesuffix("index.html"))
            pages[name] = Page((root / name).read_text(encoding="utf-8"), source)
    errors = []

    # 严格构建会检查 nav 的遗漏和无效条目。再核对发布页面与两个索引。
    docs = get_files(config).documentation_pages()
    expected = {f.url.removeprefix("./") for f in docs}
    subjects = {
        f.src_uri.split("/")[0] for f in docs
        if f.src_uri.endswith("/index.md") and f.src_uri.count("/") == 1
    }
    search = json.loads((root / "search/search_index.json").read_text(encoding="utf-8"))
    sitemap = ElementTree.parse(root / "sitemap.xml")
    for label, actual in (
        ("搜索索引", {d["location"].split("#")[0] for d in search["docs"]}),
        ("站点地图", {e.text.removeprefix(config.site_url) for e in sitemap.iterfind(".//{*}loc")}),
    ):
        for url in sorted(expected ^ actual):
            errors.append(f"{label}{'缺少' if url in expected else '多出'}页面 {url or '/'}")

    checked = 0
    for name, page in pages.items():
        for line, href in page.links:
            url = urlsplit(urljoin(page.source, href))
            if url.scheme not in {"http", "https"} or url.netloc != base.netloc:
                continue
            checked += 1
            path = unquote(url.path.removeprefix(base.path))
            dest = path + "index.html" if not path or path.endswith("/") else path
            fragment = unquote(url.fragment)
            if dest not in files:
                reason = "找不到目标文件"
            elif dest in pages and fragment and fragment not in pages[dest].ids:
                reason = "找不到锚点"
            else:
                continue
            errors.append(f"{name}:{line} {reason} {href}")

    # 总览和学科简介共用课程片段，相对链接需解析后再比较。
    catalog = pages["about/courses/index.html"].groups
    for subject in sorted(subjects | catalog.keys()):
        intro = pages.get(f"{subject}/index.html")
        if not intro or not catalog.get(subject) or catalog[subject] != intro.groups.get("courses"):
            errors.append(f"课程总览与 {subject}/ 的课程清单不一致")

    if errors:
        raise SystemExit("\n".join(errors))
    print(f"检查通过：{len(expected)} 个正式页面，{checked} 个站内链接。")


def main():
    logging.basicConfig(level=logging.WARNING, format="%(levelname)s %(message)s")
    os.environ["ENABLE_GIT_COMMITTERS"] = "false"
    os.environ["NO_MKDOCS_2_WARNING"] = "true"
    # 正式构建才访问 GitHub，PR 检查使用离线数据验证页脚署名。
    subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", "tests"], check=True)
    with TemporaryDirectory(prefix="bdma-check-") as site_dir:
        config = load_config(strict=True, site_dir=site_dir)
        config.plugins.on_startup(command="build", dirty=False)
        try:
            build(config)
            check_site(config)
        finally:
            config.plugins.on_shutdown()


if __name__ == "__main__":
    main()
