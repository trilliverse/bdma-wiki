# SCUT BDMA Wiki

> 大数据管理与应用（Big Data Management & Applications）专业 Wiki，由华南理工大学学生发起。

[![Deploy Wiki](https://github.com/trilliverse/scut-bdma-wiki/actions/workflows/deploy.yml/badge.svg)](https://github.com/trilliverse/scut-bdma-wiki/actions/workflows/deploy.yml)

线上地址：<https://trilliverse.github.io/scut-bdma-wiki/>

## 最近更新

- 2026-06-16　[计量经济学](docs/econ/econometrics/index.md) 新增 12 章笔记和 [Stata 命令速查](docs/econ/econometrics/stata-reference.md)。
- 2026-06-11　[运筹学](docs/opt/operations-research/index.md) 新增[线性规划与单纯形法](docs/opt/operations-research/linear-programming.md)。
- 2026-06-10　[最优化理论与方法](docs/opt/optimization/index.md) 新增[梯度方法](docs/opt/optimization/gradient-methods.md)、[牛顿法](docs/opt/optimization/newton-method.md)等五篇笔记。

## 本地开发

> **部署需手动触发**：push 到 main 不会自动部署。准备发布时去仓库 → Actions → "Deploy Wiki" → 右上 "Run workflow"。

```bash
# 一次性：装 uv（若未安装）
curl -LsSf https://astral.sh/uv/install.sh | sh

# 同步依赖
uv sync

# 启动本地预览（默认 http://localhost:9876/scut-bdma-wiki/）
./run.sh
# 自定义端口：./run.sh 9999

# 严格构建检查
uv run mkdocs build --strict
```

## 技术栈

- [MkDocs](https://www.mkdocs.org/) + [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
- [uv](https://docs.astral.sh/uv/) 管理 Python 环境与依赖
- GitHub Actions + GitHub Pages（`deploy-pages@v4`）
- MathJax 3 用于公式渲染

设计灵感来自 [OI-wiki](https://oi-wiki.org/) 与 [SCUT-BDA Wiki](https://scut-bda.github.io/BDA-wiki/)。

## License

笔记原创内容采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。
