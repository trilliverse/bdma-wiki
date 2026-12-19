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

在仓库根目录运行 `uv run --locked python scripts/check_site.py` 即可复现 [PR 检查](workflows/check.yml)。脚本先用离线数据测试页面署名，再在临时目录严格构建网站，核对站内链接、锚点、课程清单、搜索索引和站点地图。

### 如何保留原作者的提交

| 情况 | 处理方式 |
| --- | --- |
| 有权编辑 PR 分支 | 在原分支上以自己的身份追加提交，继续审核同一个 PR。 |
| 无权编辑 PR 分支 | 在 PR 中给出修改建议，请作者提交到原分支。作者可以保留 Fork 的原有权限。 |
| 作者暂时无法继续，维护者需要接手 | 从原 PR 最新提交创建新分支，追加修改并另开 PR。两个 PR 互相链接，说明接手原因。新 PR 合并后再确认原 PR 的状态。 |

作者自行决定是否[允许维护者编辑 Fork 分支](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/allowing-changes-to-a-pull-request-branch-created-from-a-fork)。Fork 含有 GitHub Actions 工作流时，这项授权也可能影响工作流和密钥的访问权限。

## 合并与发布

合并前对照 PR 中的提交和文件，核对每个人实际修改了哪些页面。代改时避免用 `amend`、`rebase` 或强制推送改写他人的提交。

| 情况 | 合并方式 |
| --- | --- |
| 一人独立完成，期间多次修改 | 通常选 **Squash and merge**，用 PR 标题概括这次改动。 |
| 多人共同修改了相同的页面，接受按合并后的提交时间排序 | 可以选 **Squash and merge**，核对主作者和所有共同作者的署名。 |
| 各人修改的页面不同、接手他人的 PR，或需要保留原始提交时间和哈希 | 选 **Create a merge commit**，保留各次提交。 |

共同署名对整条提交生效。例如，同学写了十章笔记，维护者只改了第三章的错字。如果把两人共同署名的提交合入全部十章，维护者也会出现在其余九章的页脚。这种情况应保留各自的提交。

多人 Squash 时，在确认合并前检查提交消息。正文后空一行，每位共同作者单独写一行 `Co-authored-by: 姓名 <邮箱>`。使用本人同意公开且已关联 GitHub 账号的邮箱，隐私邮箱可用 GitHub 提供的 `noreply` 地址。详见 [GitHub 共同署名说明](https://docs.github.com/en/pull-requests/committing-changes-to-your-project/creating-and-editing-commits/creating-a-commit-with-multiple-authors)。

Squash 后，下一次修改从最新的 `main` 新建分支，避免把已合并的提交再次带入 PR。详见 [GitHub 的 PR 合并方式](https://docs.github.com/en/pull-requests/reference/pull-request-merges)。

发布和核对页面署名时需要完整的 Git 历史。浅克隆可运行 `git fetch --unshallow origin` 补全历史。发布工作流保留 `fetch-depth: 0`，以便追溯页面更新时间和首次贡献顺序。

合入 `main` 后，维护者决定何时发布。在 GitHub Actions 中选择 [Deploy Wiki](https://github.com/trilliverse/bdma-wiki/actions/workflows/deploy.yml)，从 `main` 手动运行，发布后检查本次改动涉及的页面。
