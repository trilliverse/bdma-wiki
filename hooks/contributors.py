"""按页面的 Git 历史补全贡献者，并按首次贡献时间排列页脚名单。"""

import logging
import subprocess

import requests
from mkdocs.plugins import event_priority

log = logging.getLogger("mkdocs.hooks.contributors")
_accounts = None

_HISTORY_QUERY = """
query($owner: String!, $name: String!, $branch: String!, $after: String) {
  repository(owner: $owner, name: $name) {
    object(expression: $branch) {
      ... on Commit {
        history(first: 100, after: $after) {
          pageInfo { hasNextPage endCursor }
          nodes {
            oid
            authors(first: 100) { nodes { user { login } } }
            committer { user { login } }
          }
        }
      }
    }
  }
}
"""


def on_pre_build(config):
    # mkdocs serve 会在同一进程中重复构建。
    global _accounts
    _accounts = None


def _graphql_accounts(settings):
    """GitHub 按提交返回主作者和共同作者，未关联账号的署名没有 user。"""
    owner, name = settings["repository"].split("/")
    variables = {"owner": owner, "name": name, "branch": settings["branch"]}
    accounts = {}
    while True:
        response = requests.post(
            "https://api.github.com/graphql", timeout=15,
            headers={"Authorization": f"Bearer {settings['token']}"},
            json={"query": _HISTORY_QUERY, "variables": variables},
        )
        response.raise_for_status()
        payload = response.json()
        if payload.get("errors"):
            raise ValueError("GitHub GraphQL 查询未完整返回")
        history = payload["data"]["repository"]["object"]["history"]
        for commit in history["nodes"]:
            actors = [*commit["authors"]["nodes"], commit["committer"]]
            accounts[commit["oid"]] = [
                actor["user"]["login"] for actor in actors if actor and actor["user"]
            ]
        info = history["pageInfo"]
        if not info["hasNextPage"]:
            return accounts
        variables = {**variables, "after": info["endCursor"]}


def _github_accounts(settings):
    """没有令牌或 GraphQL 不可用时，仍可用 REST 查询作者和提交者。"""
    if settings.get("token"):
        try:
            return _graphql_accounts(settings)
        except (requests.RequestException, KeyError, TypeError, ValueError) as exc:
            log.info("无法查询共同作者，改用 REST（%s）", exc)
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
                user["login"]
                for user in (commit["author"], commit["committer"]) if user
            ]
        if "next" not in response.links:
            return accounts
        page += 1


def _page_contributors(path, accounts, people, excluded):
    # 插件只查每个文件最近 100 次提交。按本地历史补回更早的账号，保留插件的展示信息。
    history = subprocess.check_output(
        ["git", "log", "--follow", "--format=%at %H", "--", path], text=True
    )
    by_login = {p["login"].casefold(): p for p in people}
    first = {}
    for line in reversed(history.splitlines()):
        timestamp, sha = line.split()
        for login in accounts.get(sha, ()):
            key = login.casefold()
            first[key] = min(first.get(key, float("inf")), int(timestamp))
            if key not in by_login:
                by_login[key] = {"login": login, "name": login, "url": f"https://github.com/{login}"}

    # 同一次提交按 GitHub 的作者顺序展示。未匹配到提交的账号沿用插件顺序。
    ordered = sorted(first, key=first.get)
    ordered.extend(key for key in by_login if key not in first)
    return [by_login[key] for key in ordered if key not in excluded]


@event_priority(-50)
def on_page_context(context, *, page, config, nav):
    # 插件关闭或排除了当前页面时，不发起请求。
    global _accounts
    if context.get("committers_source") != "github":
        return
    settings = config.plugins["git-committers"].config
    excluded = {login.casefold() for login in settings["exclude_committers"]}
    people = [p for p in context["committers"] if p["login"].casefold() not in excluded]
    context["committers"] = people

    if _accounts is None:
        try:
            _accounts = _github_accounts(settings)
        except requests.RequestException as exc:
            log.info("无法查询 GitHub 账号，沿用原顺序（%s）", exc)
            _accounts = {}
    if not _accounts:
        return

    try:
        context["committers"] = _page_contributors(
            page.file.abs_src_path, _accounts, people, excluded
        )
    except (OSError, subprocess.CalledProcessError) as exc:
        log.info("无法读取页面历史，沿用原顺序（%s）", exc)
