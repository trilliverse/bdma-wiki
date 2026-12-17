# 计量经济学

计量经济学运用统计方法分析经济数据，研究经济变量之间的关系，检验经济理论并作出预测．

## 线性回归模型

这门课以线性回归为主．多元线性回归模型通常写作

$$
y = \beta_0 + \beta_1 x_1 + \dots + \beta_k x_k + u
$$

其中，$y$ 是被解释变量，$x_1,\dots,x_k$ 是解释变量，$u$ 是误差项．

前九章介绍如何用横截面数据估计回归系数并进行统计推断，后三章讨论时间序列数据中的趋势、平稳性和序列相关．

## 课程目录

| 主题 | 内容 | 对应章 | 状态 |
| --- | --- | --- | --- |
| [计量经济学的性质与经济数据](nature-and-data.md) | 什么是计量经济学、计量分析的基本路径、内生性来源、四类经济数据结构 | Ch1 | ✅ 已上线 |
| [简单回归模型](simple-regression.md) | SLR 模型、OLS 推导、拟合优度 $R^2$、度量单位与函数形式、SLR.1–5 与无偏性 / 方差 | Ch2 | ✅ 已上线 |
| [多元回归分析：估计](multiple-regression-estimation.md) | 偏效应解释、遗漏变量偏误、多重共线性、MLR.1–5 与高斯–马尔可夫定理 | Ch3 | ✅ 已上线 |
| [多元回归分析：推断](multiple-regression-inference.md) | 抽样分布、$t$ 检验、置信区间、线性约束与 $F$ 检验 | Ch4 | ✅ 已上线 |
| [OLS 的渐近性质](asymptotics.md) | 一致性、渐近正态、大样本推断、LM 统计量、渐近有效性 | Ch5 | ✅ 已上线 |
| [多元回归：深入专题](further-topics.md) | $\beta$ 系数、对数 / 二次 / 交互项、调整 $R^2$、预测与残差分析 | Ch6 | ✅ 已上线 |
| [含定性信息的回归](qualitative.md) | 虚拟变量、交互与差异检验、线性概率模型、政策评估 | Ch7 | ✅ 已上线 |
| [异方差性](heteroskedasticity.md) | 异方差对 OLS 的影响、稳健推断、BP / White 检验、加权最小二乘 | Ch8 | ✅ 已上线 |
| [模型设定与数据问题](specification.md) | RESET 检验、代理变量、测量误差、缺失数据 / 异常值 | Ch9 | ✅ 已上线 |
| [时间序列数据回归](time-series.md) | 时间序列模型、有限分布滞后、TS.1–6 假设、趋势与季节性 | Ch10 | ✅ 已上线 |
| [时间序列的平稳性与渐近性](ts-asymptotics.md) | 平稳与弱相关、OLS 渐近性质、单位根 / 随机游走、I(1) 与一阶差分 | Ch11 | ✅ 已上线 |
| [序列相关与异方差](serial-correlation.md) | 序列相关对 OLS 的影响、DW / BG 检验、FGLS（CO / PW）、ARCH | Ch12 | ✅ 已上线 |
| [Stata 常用命令速查](stata-reference.md) | 数据管理、回归、诊断检验、面板与时间序列常用命令 | 附录 | ✅ 已上线 |

## 课程信息

先修课程为概率论与数理统计、线性代数．实证分析中常用的命令见 [Stata 速查](stata-reference.md)．

## 相关课程

[经济与管理](../index.md) · [概率与统计](../../about/courses.md#math)

## 参考资料

- Wooldridge，《计量经济学导论：现代观点》（*Introductory Econometrics: A Modern Approach*）．笔记按本书前 12 章的顺序整理．
