"""离线核对页面署名。GitHub 账号由提交哈希关联，时间来自本地 git log。"""

import unittest
from types import SimpleNamespace
from unittest.mock import Mock, patch

import requests
from mkdocs.config import load_config

from hooks import contributors


def response(data):
    result = Mock(links={})
    result.json.return_value = data
    return result


def commit(sha, *logins):
    return {
        "oid": sha,
        "authors": {"nodes": [{"user": {"login": name} if name else None} for name in logins]},
        "committer": {"user": {"login": "web-flow"}},
    }


def history(commits, cursor=None):
    page = {
        "nodes": commits,
        "pageInfo": {"hasNextPage": cursor is not None, "endCursor": cursor},
    }
    return response({"data": {"repository": {"object": {"history": page}}}})


class ContributorTests(unittest.TestCase):
    def setUp(self):
        self.config = load_config()
        self.settings = self.config.plugins["git-committers"].config
        self.settings["token"] = "test"
        contributors.on_pre_build(self.config)
        self.post = self.enterContext(patch.object(requests, "post"))
        self.get = self.enterContext(patch.object(requests, "get"))
        self.git = self.enterContext(patch("subprocess.check_output"))

    def render(self, *names):
        page = SimpleNamespace(file=SimpleNamespace(abs_src_path="docs/notes.md"))
        context = {"committers_source": "github", "committers": [{"login": n} for n in names]}
        contributors.on_page_context(context, page=page, config=self.config, nav=None)
        return [p["login"] for p in context["committers"]]

    def test_coauthor_precedes_later_editor(self):
        self.post.return_value = history([
            commit("new", "C"), commit("old", "A", None, "B"), commit("other", "D"),
        ])
        self.git.return_value = "20 new\n10 old\n"
        self.assertEqual(self.render("C", "web-flow", "b", "A"), ["A", "b", "C"])
        # 同一次构建复用账号，但每个页面只统计自己的提交。
        self.git.return_value = "30 other\n"
        self.assertEqual(self.render("D"), ["D"])
        self.post.assert_called_once()
        self.get.assert_not_called()

    def test_excludes_claude_but_keeps_other_coauthors(self):
        self.post.return_value = history([commit("old", "A", "claude", "B")])
        self.git.return_value = "10 old\n"
        self.assertEqual(self.render("A"), ["A", "B"])

    def test_earlier_authors_beyond_first_hundred_commits(self):
        self.post.side_effect = [
            history([commit(str(i), "C") for i in range(100, 0, -1)], "next"),
            history([commit("0", "A", "B")]),
        ]
        self.git.return_value = "".join(f"{i} {i}\n" for i in range(100, -1, -1))
        self.assertEqual(self.render("C"), ["A", "B", "C"])
        self.assertEqual(self.post.call_args.kwargs["json"]["variables"]["after"], "next")

    def test_graphql_error_falls_back_to_rest(self):
        self.post.return_value = response({"errors": [{"message": "unavailable"}]})
        self.get.return_value = response([
            {"sha": "old", "author": {"login": "A"}, "committer": None},
            {"sha": "new", "author": {"login": "C"}, "committer": {"login": "web-flow"}},
        ])
        self.git.return_value = "20 new\n10 old\n"
        self.assertEqual(self.render("C", "A", "B"), ["A", "C", "B"])

    def test_offline_keeps_plugin_order_and_filters_excluded_accounts(self):
        self.settings["token"] = ""
        self.get.side_effect = requests.Timeout()
        self.assertEqual(self.render("B", "web-flow", "Claude", "A"), ["B", "A"])
        self.post.assert_not_called()
        self.git.assert_not_called()

    def test_disabled_plugin_skips_requests(self):
        contributors.on_page_context({"committers": []}, page=None, config=self.config, nav=None)
        self.post.assert_not_called()
        self.get.assert_not_called()
