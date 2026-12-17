"""按每位贡献者首次修改当前页面的时间排列页脚名单。"""

import logging
import subprocess

import requests
from mkdocs.plugins import event_priority

log = logging.getLogger("mkdocs.hooks.contributors")
_accounts = None


def on_pre_build(config):
    # mkdocs serve 会在同一进程中重复构建。
    global _accounts
    _accounts = None


def _github_accounts(settings):
    """按提交哈希关联 GitHub 账号，避免把 Git 显示名当作用户名。"""
    url = f"https://api.github.com/repos/{settings['repository']}/commits"
    token = settings.get("token")
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    accounts = {}
    page = 1
    while True:
        response = requests.get(
            url, headers=headers, timeout=10,
            params={"sha": settings["branch"], "per_page": 100, "page": page},
        )
        response.raise_for_status()
        for commit in response.json():
            accounts[commit["sha"]] = [
                user["login"].casefold()
                for user in (commit["author"], commit["committer"]) if user
            ]
        if "next" not in response.links:
            return accounts
        page += 1


def _first_contributions(path, accounts):
    history = subprocess.check_output(
        ["git", "log", "--follow", "--format=%at %H", "--", path], text=True
    )
    first = {}
    for line in history.splitlines():
        timestamp, sha = line.split()
        for login in accounts.get(sha, ()):
            first[login] = min(first.get(login, float("inf")), int(timestamp))
    return first


@event_priority(-50)
def on_page_context(context, *, page, config, nav):
    # 等 git-committers 确定名单，只调整展示顺序，不改插件缓存。
    global _accounts
    people = context.get("committers")
    if not people or len(people) < 2:
        return

    if _accounts is None:
        try:
            _accounts = _github_accounts(config.plugins["git-committers"].config)
        except requests.RequestException as exc:
            log.info("无法查询 GitHub 账号，沿用原顺序（%s）", exc)
            _accounts = {}
    if not _accounts:
        return

    try:
        first = _first_contributions(page.file.abs_src_path, _accounts)
    except (OSError, subprocess.CalledProcessError) as exc:
        log.info("无法读取页面历史，沿用原顺序（%s）", exc)
        return

    # 同时贡献的账号保留插件顺序。无法匹配的账号排在末尾。
    context["committers"] = sorted(
        people, key=lambda person: first.get(person["login"].casefold(), float("inf"))
    )
