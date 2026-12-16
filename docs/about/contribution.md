# 如何参与

感谢您愿意花时间完善 BDMA Wiki！改正一个下标、补上一步推导、分享一道试题，都能帮到下一位读者。

本站的课程笔记用 Markdown 编写．文字、公式和代码的排版示例见[格式手册](format.md)．

## 提出问题

如果你发现一处可能有误的结论，或者读到某一步没能跟上，可以直接到 [GitHub Issues](https://github.com/trilliverse/scut-bdma-wiki/issues) 留言。附上页面链接和具体段落，方便大家一起讨论。

!!! example "提问示例"
    在[线性规划与单纯形法](../opt/operations-research/linear-programming.md)的例题里，从第一张表到第二张表时，为什么选这一行作为主元行？能否补充一下比较比值的过程？

## 在网页上修改

修改一两处文字，在浏览器里就能完成。

1. 打开想修改的页面，点击正文右上角的铅笔图标，或页末的「在 GitHub 上编辑此页」。
2. 登录 GitHub。如果提示创建个人副本（Fork），按页面提示操作即可。具体步骤可参阅 [GitHub 网页编辑说明](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)。
3. 修改 Markdown 文件，预览文字和排版。提交时用一句话概括改动，例如「补充单纯形表的主元选择步骤」。
4. 向本站仓库的 `main` 分支发起 Pull Request（PR），说明修改了哪里、为什么修改。

提交后可以在 PR 中继续讨论。需要补充内容时，向同一个分支追加提交，原 PR 就会一并更新。维护者审核并合并后，你的修改会在下一次发布时出现在网站上。

## 整理一门课程 { #new-course }

可以先翻一翻[课程总览](courses.md)，看看已经有哪些笔记。如果打算整理整门课，建议先在 [Issues](https://github.com/trilliverse/scut-bdma-wiki/issues) 里看看是否有同学也在写，方便分工。只整理好一节也可以先分享。

- **已有课程**　找到对应课程目录，在课程首页的目录里加上新章节的链接。可以参考[运筹学](../opt/operations-research/index.md)的组织方式。
- **新增课程**　在 `docs/<学科>/<课程>/` 下用 `index.md` 介绍课程，章节文件放在同一目录中，如 `docs/opt/operations-research/linear-programming.md`。尚未动笔的课程只需列在[课程总览](courses.md)中。
- **更新入口**　在 `mkdocs.yml` 的 `nav` 中加入新页面。课程首页写好后，在 `docs/about/courses.md` 的相应分组里加上链接，学科简介会同步显示。新增课程或重要章节时，也可以在仓库的 `README.md` 中补一条课程更新记录。

## 在本地预览

需要同时修改多个文件，或想检查公式、表格和站内链接时，可以在本地预览。先 Fork [本站仓库](https://github.com/trilliverse/scut-bdma-wiki)，把个人副本克隆到本地，安装 [uv](https://docs.astral.sh/uv/) 后在仓库根目录运行以下命令。

```bash
uv sync
./run.sh
```

打开 <http://localhost:9876/scut-bdma-wiki/> 查看效果。保存文件后页面会自动刷新。提交前可以在另一个终端检查构建。

```bash
uv run mkdocs build --strict
```

本地默认不加载页面贡献者，无需配置 GitHub 令牌。检查完成后，将修改提交到个人副本的分支，再发起 PR。

## 许可与致谢

本站原创笔记采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 协议．感谢每一位指出问题、补充笔记和参与讨论的同学．

## 参考资料

- [OI Wiki「如何参与」](https://oi-wiki.org/intro/htc/)
