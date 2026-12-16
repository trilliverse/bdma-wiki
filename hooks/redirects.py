"""在构建时为旧网址生成静态跳转，不把跳转页加入导航和搜索。"""

import posixpath

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File


# 只为迁移前已发布的页面保留旧网址。新课程、新章节不用在此登记。
MOVED = {
    "opt/optimization": (
        "math-preliminaries", "optimality-conditions", "line-search",
        "gradient-methods", "newton-method",
    ),
    "econ/econometrics": (
        "nature-and-data", "simple-regression", "multiple-regression-estimation",
        "multiple-regression-inference", "asymptotics", "further-topics",
        "qualitative", "heteroskedasticity", "specification", "time-series",
        "ts-asymptotics", "serial-correlation", "stata-reference",
    ),
}
PLACEHOLDERS = {
    "math": ("calculus", "linear-algebra", "probability-statistics", "statistics"),
    "cs": ("computer-network", "cpp", "data-structure", "database", "java", "python-data-analysis"),
    "opt": ("game-theory", "mathematical-modeling"),
    "ds": ("data-mining", "data-visualization", "deep-learning", "machine-learning", "reinforcement-learning"),
    "bigdata": ("cloud-computing", "data-governance", "intro", "systems"),
    "econ": ("economics", "management", "supply-chain"),
}
OUTLINES = (
    "decision-analysis", "duality-sensitivity", "dynamic-programming", "goal-programming",
    "graph-network", "integer-programming", "inventory-theory", "queueing-theory", "transportation",
)


def redirects():
    for course, chapters in MOVED.items():
        old = posixpath.basename(course)
        yield old, course, ""
        for chapter in chapters:
            yield f"{old}/{chapter}", f"{course}/{chapter}", ""
    for subject, names in PLACEHOLDERS.items():
        for name in names:
            yield f"{subject}/{name}", subject, "#courses"
    course = "opt/operations-research"
    for name in OUTLINES:
        yield f"{course}/{name}", course, f"#{name}"


def on_files(files, *, config):
    pages = {file.dest_uri for file in files}
    for old, new, fragment in redirects():
        source = f"{old}/index.html"
        if source in pages:  # 将来补齐课程或章节时，正文自动取代跳转。
            continue
        if f"{new}/index.html" not in pages:
            raise PluginError(f"旧网址 {old}/ 的跳转目标 {new}/ 不存在")
        # 相对路径同时适用于本地预览和 GitHub Pages 的项目子路径。
        path = posixpath.relpath(new, old) + "/"
        html = f"""<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>页面已迁移</title>
<script>location.replace("{path}" + location.search + ("{fragment}" || location.hash))</script>
<noscript><meta http-equiv="refresh" content="0;url={path}{fragment}"></noscript>
<a href="{path}{fragment}">前往新页面</a>
</html>"""
        files.append(File.generated(config, source, content=html))
