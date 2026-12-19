# 欢迎来到 BDMA Wiki！

[![Deploy Wiki](https://github.com/trilliverse/bdma-wiki/actions/workflows/deploy.yml/badge.svg)](https://github.com/trilliverse/bdma-wiki/actions/workflows/deploy.yml)

**[在线阅读](https://trilliverse.github.io/bdma-wiki/)** · [课程总览](https://trilliverse.github.io/bdma-wiki/about/courses/) · [如何参与](https://trilliverse.github.io/bdma-wiki/about/contribution/) · [反馈问题](https://github.com/trilliverse/bdma-wiki/issues)

## 内容

**BDMA**（Big Data Management & Applications，**大数据管理与应用**）是隶属于管理科学与工程类的交叉学科本科专业（专业代码: 120108T）．本专业以**数学**、**计算机科学**和**数据科学**为技术方法底座，聚焦大规模数据的治理、智能分析与系统构建，致力于通过前沿的数据工程与算法技术驱动管理洞察与智能决策．

**BDMA Wiki** 是由华南理工大学学生发起的大数据管理与应用专业知识社区．我们整理了相关课程的知识笔记、定理推导、模拟试题等内容，大家可以从[课程总览](https://trilliverse.github.io/bdma-wiki/about/courses/)按学科查找所需的资料，供学习和复习时查阅．

我们希望每一届同学留下的笔记和心得，都能让后来的同学少花些时间搜集资料，多留些时间钻研自己感兴趣的问题．也欢迎来自不同学校的同学在这里交流学习经验，一起完善这份专业 Wiki．

## 最近更新

- 2026-12-19　[数据库原理与应用](https://trilliverse.github.io/bdma-wiki/cs/database/)新增第 1–7、11、12 章笔记和[期末复习]建议．
- 2026-12-17　[数学建模与优化](https://trilliverse.github.io/bdma-wiki/opt/mathematical-modeling/)新增第 3–10 章笔记，并为部分知识点提供交互演示．
- 2026-12-17　[大数据管理导论](https://trilliverse.github.io/bdma-wiki/bigdata/bigdata-intro/)新增两套[模拟试题](https://trilliverse.github.io/bdma-wiki/bigdata/bigdata-intro/exam/)（2023 A、2023 B），附参考答案与简析．
- 2026-12-17　[机器学习](https://trilliverse.github.io/bdma-wiki/ds/machine-learning/)新增第 1–8 章笔记、[计算练习](https://trilliverse.github.io/bdma-wiki/ds/machine-learning/practice-calculations/)、[公式速查](https://trilliverse.github.io/bdma-wiki/ds/machine-learning/cheatsheet/)和[期末实战攻略](https://trilliverse.github.io/bdma-wiki/ds/machine-learning/exam-guide/)．
- 2026-06-16　[计量经济学](https://trilliverse.github.io/bdma-wiki/econ/econometrics/)新增 12 章笔记和 [Stata 命令速查](https://trilliverse.github.io/bdma-wiki/econ/econometrics/stata-reference/)．
- 2026-06-11　[运筹学](https://trilliverse.github.io/bdma-wiki/opt/operations-research/)新增[线性规划与单纯形法](https://trilliverse.github.io/bdma-wiki/opt/operations-research/linear-programming/)．
- 2026-06-10　[最优化理论与方法](https://trilliverse.github.io/bdma-wiki/opt/optimization/)新增[梯度方法](https://trilliverse.github.io/bdma-wiki/opt/optimization/gradient-methods/)、[牛顿法](https://trilliverse.github.io/bdma-wiki/opt/optimization/newton-method/)等五篇笔记．

## 如何参与

我们非常欢迎你为 BDMA Wiki 编写和修订内容，具体参与方式见[贡献指南](https://trilliverse.github.io/bdma-wiki/about/contribution/)．


## 本地预览

本站使用 [MkDocs](https://www.mkdocs.org/) 和 [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) 构建．只改几处文字可以直接在网页上编辑．整理整章笔记时，建议在本地预览公式、表格和插图．

先安装 [Git](https://git-scm.com/downloads) 和 [uv](https://docs.astral.sh/uv/getting-started/installation/)．已经安装的同学可以跳过这一步．

<details>
<summary>安装 uv</summary>

Windows（PowerShell）

```powershell
winget install --id astral-sh.uv -e
```

macOS 或 Linux

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

安装完成后，重新打开终端，运行 `uv --version` 确认安装成功．

</details>

下面的命令在 Windows PowerShell、macOS 和 Linux 终端中通用．准备参与贡献的同学可以先 Fork 仓库，将第一行的地址换成个人副本的地址．

```shell
git clone https://github.com/trilliverse/bdma-wiki.git
cd bdma-wiki
uv sync --locked
uv run --locked mkdocs serve --dev-addr 127.0.0.1:9876
```

打开 [本地站点](http://127.0.0.1:9876/bdma-wiki/) 即可预览，保存文件后页面会自动刷新．按 `Ctrl+C` 停止预览．端口被占用时，将命令和网址中的 `9876` 一并换成其他端口．

提交前，在仓库根目录运行与 PR 相同的检查．

```shell
uv run --locked python scripts/check_site.py
```

## 发布

合入 `main` 的改动会在下次发布时上线．维护者在 [Deploy Wiki](https://github.com/trilliverse/bdma-wiki/actions/workflows/deploy.yml) 中选择「Run workflow」，从 `main` 手动发布．审核与合并流程见[维护者协作约定](.github/MAINTAINING.md)．

## 许可

本站原创笔记采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 协议．

## 鸣谢

本项目受 [OI Wiki](https://oi-wiki.org/) 和 [CS 自学指南](https://csdiy.wiki/) 的启发，在编写过程中参考了诸多资料，在此一并致谢．

非常感谢一起完善 **BDMA Wiki** 的[小伙伴们](https://github.com/trilliverse/bdma-wiki/graphs/contributors)！祝君学业有成，前程似锦！

[![BDMA Wiki 贡献者头像](https://contrib.rocks/image?repo=trilliverse/bdma-wiki)](https://github.com/trilliverse/bdma-wiki/graphs/contributors)

## Star History

<a href="https://www.star-history.com/?repos=trilliverse%2Fbdma-wiki&amp;type=date&amp;legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=trilliverse/bdma-wiki&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <img alt="BDMA Wiki 的 GitHub Star 增长曲线" src="https://api.star-history.com/chart?repos=trilliverse/bdma-wiki&amp;type=date&amp;legend=top-left" />
  </picture>
</a>
