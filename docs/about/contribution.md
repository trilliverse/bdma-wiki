# 如何参与

感谢大家一起完善 BDMA Wiki！改正一个下标、补上一步推导，或是分享一道例题的解法，都能帮到下一位读者．

本站的课程笔记用 Markdown 编写．文字、公式和代码的排版示例见[格式手册](format.md)．

## 提出问题

对结论有疑问，或是读到某一步没能跟上，欢迎在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 留言．附上页面链接和具体段落，方便大家一起讨论．

!!! example "提问示例"
    在[线性规划与单纯形法](../opt/operations-research/linear-programming.md)的例题里，从第一张表到第二张表时，为什么选这一行作为主元行？能否补充一下比较比值的过程？

## 在网页上修改

改正错字或补充几句话，在浏览器里就能完成，无需先开 Issue．

1. 打开要修改的页面，点击正文右上角的铅笔图标，或页末的「在 GitHub 上编辑此页」．
2. 登录 GitHub．如果页面提示创建个人副本（Fork），按提示操作即可．
3. 编辑 Markdown 文件并预览．将改动提交到新分支，用一句话概括修改内容，如「补充单纯形表的主元选择步骤」．
4. 向[本站仓库](https://github.com/trilliverse/bdma-wiki)的 `main` 分支发起 Pull Request（PR），简要说明修改的原因．

具体操作可参阅 [GitHub 网页编辑说明](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)．

## 整理一门课程 { #new-course }

[课程总览](courses.md)列出了各学科的课程和已有笔记．整理好一节就可以先分享．打算整理整门课时，建议先到 [Issues](https://github.com/trilliverse/bdma-wiki/issues) 看看有没有同学也在写，方便分工．

- **补充已有章节**　直接编辑对应的 Markdown 文件．
- **新增章节**　把新文件放在课程首页 `index.md` 所在的目录．在课程首页加上章节链接，再将章节加入 `mkdocs.yml` 的 `nav`．可以参考[运筹学](../opt/operations-research/index.md)的课程目录．
- **新增课程**　在 `docs/<学科>/<课程>/` 下编写 `index.md`，用课程名作一级标题，介绍课程并列出已有资料．在 `nav` 中将课程首页放在该课程的第一项，统一命名为「课程概览」，随后列出已有章节．再到 `docs/about/courses.md` 的对应学科分组中，加上指向课程首页的链接．学科简介会同步显示这份清单．

尚未动笔的课程只在总览中列出名称，等有了正文再建页面．

## 在本地预览与检查

首次参与时，先 Fork [本站仓库](https://github.com/trilliverse/bdma-wiki)，将个人副本克隆到本地．有仓库写入权限的同学可直接克隆本站仓库．

从最新的 `main` 创建工作分支．使用 Agent 协助整理笔记时，可以让它先读一读仓库根目录的 `AGENTS.md`．

安装 [uv](https://docs.astral.sh/uv/getting-started/installation/) 后，在仓库根目录运行以下命令．Windows PowerShell、macOS 和 Linux 终端都可以使用．

```shell
uv sync --locked
uv run --locked mkdocs serve --dev-addr 127.0.0.1:9876
```

打开[本地预览](http://127.0.0.1:9876/bdma-wiki/)，保存文件后页面会自动刷新．涉及公式、表格或插图时，记得看一眼实际排版．按 `Ctrl+C` 停止预览．

另开一个终端，进入仓库根目录，运行与 PR 相同的检查．

```shell
uv run --locked python scripts/check_site.py
```

脚本会在临时目录构建网站，检查导航、站内链接、锚点、课程清单和索引．本地检查无需 GitHub 令牌．

提交前，请再核对一遍公式推导、例题结果和[资料出处](format.md#sources)．确认后，将改动提交并推送到工作分支，向本站的 `main` 发起 PR．

## 提交 PR 之后

大家可以在 PR 中讨论修改意见．需要补充内容时，继续向原分支提交并推送即可，原 PR 会一并更新．维护者审核并合并后，改动会在下一次发布时出现在网站上．

页面底部会按首次修改该页的时间列出贡献者．在本地提交时，请使用已关联 GitHub 账号的邮箱．如果不想公开个人邮箱，可以使用 [GitHub 提供的 `noreply` 地址](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)．

多人一起整理笔记时，建议各自提交负责的部分，并在 PR 中说明分工．如果大家共同完成同一篇笔记，可以在合并前和维护者核对共同署名．

## 许可与致谢

本站原创笔记采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 协议．感谢每一位指出问题、补充笔记和参与讨论的同学．

## 参考资料

- [OI Wiki「如何参与」](https://oi-wiki.org/intro/htc/)
