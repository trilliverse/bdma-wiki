# 最优化理论与方法

这门课主要讨论无约束非线性优化。我们先介绍判断极小点的条件，再讨论一维搜索、梯度方法和牛顿法。

## 优化问题的一般形式

$$
\begin{aligned}
\min_{\boldsymbol{x} \in \mathbb{R}^n}\ & f(\boldsymbol{x}) \\
\text{s.t.}\ & g_i(\boldsymbol{x}) \le 0, \quad i \in \mathbb{I} = \{1, \dots, m\} \\
& h_j(\boldsymbol{x}) = 0, \quad j \in \mathbb{E} = \{1, \dots, p\}
\end{aligned}
$$

其中，$f$ 是目标函数，$g_i$ 和 $h_j$ 分别表示不等式约束和等式约束。去掉这些约束，就得到无约束优化问题。求 $f$ 的最大值也可以转化为求 $-f$ 的最小值。

## 课程目录

| 主题 | 内容 | 对应课件 | 状态 |
| --- | --- | --- | --- |
| [数学预备知识](math-preliminaries.md) | 记法与证明方法、向量与矩阵、线性变换与二次型、凸集等几何概念、多元微积分（梯度 / 泰勒展开） | Ch1–Ch5 | ✅ 已上线 |
| [无约束优化的最优性条件](optimality-conditions.md) | 局部极小点、可行方向与方向导数、FONC / SONC / SOSC | Ch6 | ✅ 已上线 |
| [一维搜索方法](line-search.md) | 黄金分割、斐波那契、二分、牛顿法、割线法、划界法、非精确步长条件 | Ch7 | ✅ 已上线 |
| [梯度方法](gradient-methods.md) | 最速下降法、收敛性与收敛速度分析、条件数与收敛阶 | Ch8 | ✅ 已上线 |
| [牛顿法](newton-method.md) | 牛顿法及其性质、Levenberg–Marquardt 修正、非线性最小二乘 | Ch9 | ✅ 已上线 |

共轭方向法和拟牛顿法也在课程大纲中，笔记尚待补充。

## 相关课程

线性规划及其求解方法见[运筹学](../operations-research/index.md)。梯度方法和牛顿法也常用于机器学习中的参数估计。

## 参考资料

- Chong & Żak，《最优化导论》（*An Introduction to Optimization*）．
