# 维护者协作约定

我们通过 Pull Request（PR）把改动合入 `main`，维护者自己的修改也走同一流程。每个 PR 解决一件事，方便大家了解改动的来由，日后也容易查找。

## 从哪里开始

外部贡献者在个人 Fork 中建立分支，有写入权限的成员直接在本仓库建立分支。大家都从最新的 `main` 开始，向本仓库的 `main` 发起 PR。审核期间的修改继续提交到原分支。

分支名建议用英文简述改动，如 `docs/linear-algebra`、`fix/ols-variance`、`feat/course-search`、`refactor/navigation` 或 `chore/dependencies`。合并后可删除本仓库对应的临时分支。

## 审核与修改

外部贡献由维护者审阅。只有一位维护者时，维护者自己发起的 PR 可以自查后合并，暂不要求另一人批准。有第二位稳定维护者后，再考虑要求一人批准。

1. 查看 PR 的完整差异。涉及公式或结论时，核对推导和资料来源。有疑问就在对应行留言，说明需要核实的地方。
2. 涉及推导、观点或大段改写时，先与作者讨论。错字、断链等小问题可以在有权限时直接修正。
3. 合并前复查最新提交，确认讨论已解决，预览受影响的页面，并等 `Wiki validation` 检查通过。

在仓库根目录运行 `uv run --locked python scripts/check_site.py` 即可复现 [PR 检查](workflows/check.yml)。脚本在临时目录严格构建网站，核对站内链接、锚点、课程清单、搜索索引和站点地图。

### 如何保留原作者的提交

| 情况 | 处理方式 |
| --- | --- |
| 有权编辑 PR 分支 | 在原分支上以自己的身份追加提交，继续审核同一个 PR。 |
| 无权编辑 PR 分支 | 在 PR 中给出修改建议，请作者提交到原分支。作者可以保留 Fork 的原有权限。 |
| 作者暂时无法继续，维护者需要接手 | 从原 PR 最新提交创建新分支，追加修改并另开 PR。两个 PR 互相链接，说明接手原因。新 PR 合并后再确认原 PR 的状态。 |

作者自行决定是否[允许维护者编辑 Fork 分支](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/allowing-changes-to-a-pull-request-branch-created-from-a-fork)。Fork 含有 GitHub Actions 工作流时，这项授权也可能影响工作流和密钥的访问权限。

## 合并与发布

合并时选择 **Create a merge commit**。GitHub 会保留分支上各次提交的作者和原始提交哈希，另建一条合并记录。代改时避免用 `amend`、`rebase` 或强制推送改写他人的提交。详见 [GitHub 的 PR 合并方式](https://docs.github.com/en/pull-requests/reference/pull-request-merges)。

合入 `main` 后，维护者决定何时发布。在 GitHub Actions 中选择 [Deploy Wiki](https://github.com/trilliverse/bdma-wiki/actions/workflows/deploy.yml)，从 `main` 手动运行，发布后检查本次改动涉及的页面。
