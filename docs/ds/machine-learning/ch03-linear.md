# 第 3 章：线性模型

!!! info "本章定位"
    - **全书位置**：对应 [课程概览](index.md) 中**优化边界线（判别式阵营）的底座**．本章用「一条直线 / 一个超平面」打底，是理解第 5 章神经网络（线性变换与非线性激活交替组合）与第 6 章 SVM（最大间隔超平面）的直接前置．

## 一、直觉破冰：一根直线的三种用法

线性模型的基本形式极其简单，就是对样本的各个属性做加权求和再加上偏置：

$$
f(\mathbf{x}) = \mathbf{w}^T\mathbf{x} + b
$$

它的核心优势在于**形式简单、易于建模、可解释性强**（权重 $w_i$ 直观反映了第 $i$ 个属性的重要性）．面对不同的监督学习任务，第 3 章把这根直线玩出了三种完全不同的视角：

| 算法 | 任务类型 | 核心直觉 | 优化目标 | 求解方式 |
| :--- | :--- | :--- | :--- | :--- |
| **线性回归** | 回归 | 直接用直线去贴合连续目标值 $y$ | 最小化残差平方和（最小二乘） | 满秩直接求**解析解**；不满秩用岭回归/GD |
| **对数几率回归** | 二分类 | 给线性打分套上 Sigmoid 压缩到 $(0,1)$ 拟合后验概率 | 最大化对数似然（或最小化负对数似然） | 无闭式解，需**梯度法 / 牛顿法迭代** |
| **线性判别分析（LDA）** | 二分类 / 降维 | 找一条投影轴，让同类点缩成一团、异类中心离得最远 | 最大化广义瑞利商（类间散度 / 类内散度） | 直接求**解析解** $\mathbf{w} = \mathbf{S}_w^{-1}(\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1)$ |

> **前置预处理（离散属性编码）**：有「序」关系的离散属性（如高/中/低）可连续化为连续值（如 $1.0, 0.5, 0.0$）；无「序」关系且有 $k$ 个取值的离散属性（如西瓜/南瓜/黄瓜）必须转换为 $k$ 维**独热向量（One-Hot）**，避免引入虚假的大小偏序关系．

## 二、3.2 线性回归：最小二乘、矩阵不可逆与牛顿法等价证明

### 1. 一元与多元正规方程（闭式解）

* **一元线性回归**（$f(x_i) = wx_i + b$）：对均方误差求偏导令零，先求斜率再代回求截距：

$$
w = \frac{\sum_{i=1}^m y_i(x_i - \bar{x})}{\sum_{i=1}^m x_i^2 - \frac{1}{m}\left(\sum_{i=1}^m x_i\right)^2}, \qquad b = \frac{1}{m}\sum_{i=1}^m (y_i - wx_i) = \bar{y} - w\bar{x}
$$

* **多元线性回归（矩阵求解法）**：将偏置项 $b$ 吸收进参数向量 $\hat{\mathbf{w}} = (w_0, w_1, \dots, w_d)^T$，并在特征矩阵左侧补一列全 $1$ 构成增广矩阵 $\mathbf{X}$．优化目标为 $\min_{\hat{\mathbf{w}}} (\mathbf{y} - \mathbf{X}\hat{\mathbf{w}})^T(\mathbf{y} - \mathbf{X}\hat{\mathbf{w}})$，求导令零得正规方程 $\mathbf{X}^T\mathbf{X}\hat{\mathbf{w}} = \mathbf{X}^T\mathbf{y}$．当 $\mathbf{A} = \mathbf{X}^T\mathbf{X}$ 满秩可逆时，直接得唯一闭式解：

$$
\hat{\mathbf{w}}^* = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}
$$

* **梯度下降递推法**：若采用带 $\frac{1}{2}$ 的平方误差 $E = \frac{1}{2}(\mathbf{X}\hat{\mathbf{w}} - \mathbf{y})^T(\mathbf{X}\hat{\mathbf{w}} - \mathbf{y})$，梯度为 $\nabla E = \mathbf{X}^T(\hat{\mathbf{y}} - \mathbf{y})$，迭代更新公式为：

$$
\hat{\mathbf{w}}^{(k+1)} = \hat{\mathbf{w}}^{(k)} - \eta \mathbf{X}^T(\hat{\mathbf{y}}^{(k)} - \mathbf{y})
$$

  *(注：若误差函数不带 $\frac{1}{2}$，则梯度多一个系数 $2$，即 $\nabla E = 2\mathbf{X}^T(\hat{\mathbf{y}} - \mathbf{y})$．)*

### 2. XᵀX 不可逆时的 4 种解法

当设计矩阵 $\mathbf{X}$ 不满列秩时，$\mathbf{X}^T\mathbf{X}$ 不可逆．例如，样本数少于设计矩阵的列数，或某一列可由其他列线性表示．此时使均方误差最小的参数有无穷多组解，考场按场景选用：

1. **引入 L2 正则化（岭回归，课件重点）**：

$$
\hat{\mathbf{w}}^* = (\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^T\mathbf{y} \quad (\lambda > 0)
$$

2. **高斯消元求通解 + 按归纳偏好定特解**（手算题未给 $\lambda$ 时最常用）：直接解正规方程组 $\mathbf{X}^T\mathbf{X}\hat{\mathbf{w}} = \mathbf{X}^T\mathbf{y}$ 写出含自由未知量的通解，再按归纳偏好指定特解（如令自由变量为 $0$ 剔除冗余特征，或取 $\|\hat{\mathbf{w}}\|_2$ 最小的解）．
3. **伪逆矩阵（编程常用）**：通过奇异值分解求广义逆 $\hat{\mathbf{w}}^* = \mathbf{X}^+\mathbf{y}$．
4. **梯度下降法迭代**：绕开求逆直接递推（从全 $0$ 初值出发自动收敛到最小二范数特解）．

### 3. 公式证明：为什么多元线性回归的牛顿法与矩阵法完全一样？

对多元线性回归的误差函数 $E(\hat{\mathbf{w}}) = (\mathbf{y} - \mathbf{X}\hat{\mathbf{w}})^T(\mathbf{y} - \mathbf{X}\hat{\mathbf{w}})$ 直接求一阶导与二阶导：

1. **一阶导数（梯度）**：

$$
\nabla E(\hat{\mathbf{w}}) = 2\mathbf{X}^T\mathbf{X}\hat{\mathbf{w}} - 2\mathbf{X}^T\mathbf{y}
$$

2. **二阶导数（海森矩阵）**：

$$
\mathbf{H} = \nabla^2 E(\hat{\mathbf{w}}) = 2\mathbf{X}^T\mathbf{X} \quad (\text{常数矩阵，不随 } \hat{\mathbf{w}} \text{ 变化})
$$

3. **代入牛顿法更新公式**（假设 $\mathbf{X}^T\mathbf{X}$ 可逆）：

$$
\begin{aligned}
\hat{\mathbf{w}}^{(1)} &= \hat{\mathbf{w}}^{(0)} - \mathbf{H}^{-1}\nabla E(\hat{\mathbf{w}}^{(0)}) \\
&= \hat{\mathbf{w}}^{(0)} - (2\mathbf{X}^T\mathbf{X})^{-1}\big(2\mathbf{X}^T\mathbf{X}\hat{\mathbf{w}}^{(0)} - 2\mathbf{X}^T\mathbf{y}\big) \\
&= \hat{\mathbf{w}}^{(0)} - \hat{\mathbf{w}}^{(0)} + (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y} \\
&= (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}
\end{aligned}
$$

**结论与几何直觉**：当设计矩阵列满秩且牛顿步长为 $1$ 时，无论初始值 $\hat{\mathbf{w}}^{(0)}$ 取什么，牛顿法**第 1 步就直接抵消初值、一步跳到正规方程的精确闭式解**（第 2 轮起梯度为 $\mathbf{0}$，参数原地不动）．因为牛顿法的本质是用一个**二次抛物面**去局部近似目标函数并一步跳到谷底，而线性回归的平方误差函数**本身就是标准的二次抛物面**，近似零误差，故一步直达最优．相反，对数几率回归含有非线性对数指数项，海森矩阵 $\mathbf{H}(\boldsymbol{\beta}) = \mathbf{X}^T\mathbf{W}\mathbf{X}$ 随参数不断变化，因此必须多轮迭代．

## 三、3.3 对数几率回归（Logistic Regression）

### 1. 模型形式与极大似然目标

虽名为「回归」，实为**二分类**方法（$y \in \{0, 1\}$）．利用 Sigmoid 函数将线性预测 $z = \boldsymbol{\beta}^T\hat{\mathbf{x}}$ 映射到 $(0, 1)$ 估计正例后验概率 $p = P(y=1 \mid \mathbf{x})$：

$$
p = \frac{1}{1 + e^{-z}}, \qquad \ln\frac{p}{1-p} = \mathbf{w}^T\mathbf{x} + b
$$

其中 $\frac{p}{1-p}$ 称为**几率（Odds）**，$\ln\frac{p}{1-p}$ 称为**对数几率（Logit）**．通过极大似然法估计参数，等价于**最大化对数似然函数** $l(\boldsymbol{\beta})$，或**最小化负对数似然函数** $\ell(\boldsymbol{\beta})$：

$$
\ell(\boldsymbol{\beta}) = \sum_{i=1}^m \left( -y_i \boldsymbol{\beta}^T\hat{\mathbf{x}}_i + \ln\left(1 + e^{\boldsymbol{\beta}^T\hat{\mathbf{x}}_i}\right) \right)
$$

### 2. 考场统一起手式与两种迭代算法

手算对数几率回归，**一律先从 $\boldsymbol{\beta}^{(0)} = \mathbf{0}$（即所有样本 $p_i^{(0)} = 0.5$）起手算一次梯度** $\nabla l(\mathbf{0}) = \mathbf{X}^T(\mathbf{y} - 0.5\cdot\mathbf{1})$：

* 若算出来**全为 $\mathbf{0}$**（如对称/同或分布）：因为 $l(\boldsymbol{\beta})$ 是严格凹函数，$\boldsymbol{\beta}^* = \mathbf{0}$ 就是唯一全局最优解，直接收工！
* 若**不全为 $\mathbf{0}$**，则顺势将其作为第 1 轮梯度继续迭代：
  * **梯度上升法（最大化 $l$）**：

    $$
    \boldsymbol{\beta}^{(t+1)} = \boldsymbol{\beta}^{(t)} + \eta \mathbf{X}^T(\mathbf{y} - \mathbf{p}^{(t)})
    $$

  * **牛顿法（最小化 $\ell$，不需要学习率 $\eta$）**：

    $$
    \nabla \ell(\boldsymbol{\beta}) = \mathbf{X}^T(\mathbf{p} - \mathbf{y}), \qquad \mathbf{H} = \frac{\partial^2 \ell}{\partial \boldsymbol{\beta}\partial \boldsymbol{\beta}^T} = \mathbf{X}^T\mathbf{W}\mathbf{X}
    $$

    $$
    \boldsymbol{\beta}^{(t+1)} = \boldsymbol{\beta}^{(t)} - \mathbf{H}^{-1}\nabla\ell(\boldsymbol{\beta}^{(t)})
    $$

    其中 $\mathbf{W} = \operatorname{diag}\big(p_i(1-p_i)\big)$．特别地，在 $\boldsymbol{\beta}^{(0)} = \mathbf{0}$ 处所有 $p_i = 0.5$，海森矩阵直接简化为 $\mathbf{H}^{(0)} = 0.25\,\mathbf{X}^T\mathbf{X}$．

> **省算技巧**：利用 Sigmoid 对称性 $\sigma(-z) = 1 - \sigma(z)$，算完 $z = +2$ 对应 $0.8808$ 后，$z = -2$ 直接写 $1 - 0.8808 = 0.1192$，不用反复按计算器．

## 四、3.4 线性判别分析（LDA）

LDA 是一种经典的监督降维与二分类方法，核心思想是寻找投影方向 $\mathbf{w}$，使得投影后**同类样本点尽可能近（类内散度 $\mathbf{S}_w$ 小）、异类样本中心尽可能远（类间散度 $\mathbf{S}_b$ 大）**，即最大化广义瑞利商：

$$
J(\mathbf{w}) = \frac{\mathbf{w}^T\mathbf{S}_b\mathbf{w}}{\mathbf{w}^T\mathbf{S}_w\mathbf{w}}, \qquad \mathbf{S}_w = \boldsymbol{\Sigma}_0 + \boldsymbol{\Sigma}_1, \qquad \mathbf{S}_b = (\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1)(\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1)^T
$$

### LDA 手算 5 步闭环

1. **算两类均值向量**：$\boldsymbol{\mu}_k = \frac{1}{N_k}\sum_{\mathbf{x}\in X_k} \mathbf{x}$．
2. **算两类类内散度矩阵 $\boldsymbol{\Sigma}_0, \boldsymbol{\Sigma}_1$**：按教材定义不除以样本数，即 $\boldsymbol{\Sigma}_k = \sum_{\mathbf{x}\in X_k}(\mathbf{x}-\boldsymbol{\mu}_k)(\mathbf{x}-\boldsymbol{\mu}_k)^T$．**考场速算**：把去中心化列向量 $\mathbf{x}_i - \boldsymbol{\mu}_k$ 拼成矩阵 $\mathbf{D}_k$，直接算 $\mathbf{D}_k\mathbf{D}_k^T$（3 秒自查：$\mathbf{D}_k$ 每行之和为 $0$，$\boldsymbol{\Sigma}_k$ 必对称且主对角元 $\ge 0$）．
3. **求总类内散度矩阵及其逆**：$\mathbf{S}_w = \boldsymbol{\Sigma}_0 + \boldsymbol{\Sigma}_1$，求 $\mathbf{S}_w^{-1}$．
4. **求最优投影方向 $\mathbf{w}$**：

$$
\mathbf{w} = \mathbf{S}_w^{-1}(\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1)
$$

5. **算中心投影、判别阈值并分类**：算 $y_0 = \mathbf{w}^T\boldsymbol{\mu}_0$、$y_1 = \mathbf{w}^T\boldsymbol{\mu}_1$，取中点 $y^* = \frac{y_0 + y_1}{2}$ 为阈值；新样本投影 $y_{\text{test}} = \mathbf{w}^T\mathbf{x}_{\text{test}}$ 离哪个中心近就判为哪类．

## 五、3.5 多分类学习与 3.6 类别不平衡（概念速览）

* **多分类拆分策略**（设共有 $N$ 个类别）：
  * **一对一（OvO）**：两两配对训练 $\frac{N(N-1)}{2}$ 个二分类器，测试时投票．类别多时存储与测试开销大，但每个分类器只用两类数据，训练较快．
  * **一对其余（OvR）**：每次将 1 类作正例、其余作反例，共训练 $N$ 个二分类器．测试快，但单次训练使用全量样本．
  * **多对多（MvM）**：典型代表为纠错输出码（ECOC），通过编码矩阵将多分类转化为多次正反类划分，具备一定容错能力．
* **类别不平衡与再缩放**：当正反例数目悬殊（$m^+ \neq m^-$）时，直接用 $\frac{y}{1-y} > 1$ 判定会严重偏向多数类．需按训练集真实比例做**再缩放**：

$$
\frac{y'}{1-y'} = \frac{y}{1-y} \times \frac{m^-}{m^+}
$$

## 六、避坑红线与高频答疑

!!! warning "第 3 章考场 4 条书写与计算红线"
    1. **全列向量铁律**：在线性回归与对数几率回归中，**永远写 $\mathbf{z} = \mathbf{X}\boldsymbol{\beta}$**（不要写 $\boldsymbol{\beta}^T\mathbf{X}^T$），保证 $\mathbf{z}, \mathbf{p}, \mathbf{y}, \nabla\ell, \boldsymbol{\beta}$ 全程为列向量，杜绝行列维度打架．
    2. **岭回归是加号**：主对角线永远是 **加上 $+\lambda\mathbf{I}$**，切勿写成 $-\lambda\mathbf{I}$，也别漏掉括号外的求逆．
    3. **预测新样本别漏偏置 $1$**：使用增广权重 $\hat{\mathbf{w}} = (w_0, w_1, w_2)^T$ 预测新样本时，必须补 $1$ 写成 $\hat{\mathbf{w}}^T(1, X_1, X_2)^T$．
    4. **LDA 千万不要补全 $1$ 列**：求投影方向 $\mathbf{w}$ 时直接用原始特征向量 $\mathbf{x}$ 算均值和散度矩阵．

??? question "Q1：对数几率回归为什么有的题可以直接令偏导为 0 求解，有的题必须迭代？"
    - **对称/线性不可分特例**：在 $\boldsymbol{\beta} = \mathbf{0}$（所有 $p_i = 0.5$）处恰好满足 $\nabla l(\mathbf{0}) = \mathbf{0}$；由于对数似然函数是严格凹函数，零解就是唯一全局最优解，验证成立即可结束．
    - **严格线性可分数据**：由于 $0 < p_i < 1$，对应可分特征的偏导恒严格大于 $0$，梯度方程在有限实数范围内无解（权重趋向无穷大），只能通过梯度上升或牛顿法迭代有限轮取近似解．

??? question "Q2：LDA 为什么没有截距项 $b$？算出的 $\mathbf{w}$ 带负号或分数系数影响分类吗？"
    - **截距项藏在阈值里**：求投影方向 $\mathbf{w}$ 时，给 $y = \mathbf{w}^T\mathbf{x}$ 加上 $b$ 只是把所有点在数轴上整体平移，完全不改变类内紧凑度和类间距离；分类时比较 $\mathbf{w}^T\mathbf{x}$ 与中点阈值 $y^*$，移项写成 $\mathbf{w}^T\mathbf{x} - y^* \gtrless 0$，$-y^*$ 就是分类超平面的截距项．
    - **缩放与取反不影响分类**：给 $\mathbf{w}$ 乘任意非零常数（包括负号）只改变数轴朝向和刻度，不改变投影直线本身；只要计算 $y_0, y_1$ 和 $y_{\text{test}}$ 时统一使用同一个 $\mathbf{w}$ 即可．

## 七、精选题例（3.2、3.3、3.4 全覆盖）

??? example "例题 1（3.2 线性回归）：矩阵正规方程 + 梯度下降法（点击展开解析）"
    **题目**：给定如下 4 条训练样本，设多元线性回归模型为 $\hat{Y} = w_0 + w_1 X_1 + w_2 X_2$：

    | 样本编号 | $X_1$ | $X_2$ | $Y$ |
    | :---: | :---: | :---: | :---: |
    | 1 | $0$ | $1$ | $2$ |
    | 2 | $1$ | $0$ | $4$ |
    | 3 | $1$ | $2$ | $2$ |
    | 4 | $2$ | $1$ | $8$ |

    1. **矩阵正规方程法**：求最优参数 $\hat{\mathbf{w}}^*$、训练集均方误差 $\text{MSE}$，并预测新样本 $(3, 2)$；
    2. **梯度下降法**：取误差函数 $E(\hat{\mathbf{w}}) = \frac{1}{2}\|\mathbf{X}\hat{\mathbf{w}} - \mathbf{y}\|^2$，初始参数 $\hat{\mathbf{w}}^{(0)} = (0, 0, 0)^T$，学习率 $\eta = 0.05$，完成 2 轮迭代求 $\hat{\mathbf{w}}^{(1)}$ 和 $\hat{\mathbf{w}}^{(2)}$．

    ---

    **参考解析**：

    构建增广特征矩阵 $\mathbf{X}$（首列补 $1$）与标签列向量 $\mathbf{y}$：

    $$
    \mathbf{X} = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 1 & 1 & 2 \\ 1 & 2 & 1 \end{pmatrix}, \qquad \mathbf{y} = \begin{pmatrix} 2 \\ 4 \\ 2 \\ 8 \end{pmatrix}
    $$

    **1. 矩阵正规方程法**
    - 计算 $\mathbf{X}^T\mathbf{X}$ 及其逆矩阵（$\det(\mathbf{X}^T\mathbf{X}) = 16$）：

    $$
    \mathbf{X}^T\mathbf{X} = \begin{pmatrix} 4 & 4 & 4 \\ 4 & 6 & 4 \\ 4 & 4 & 6 \end{pmatrix}, \qquad (\mathbf{X}^T\mathbf{X})^{-1} = \begin{pmatrix} 1.25 & -0.5 & -0.5 \\ -0.5 & 0.5 & 0 \\ -0.5 & 0 & 0.5 \end{pmatrix}
    $$

    - 计算 $\mathbf{X}^T\mathbf{y} = (16,\; 22,\; 14)^T$，求解最优参数：

    $$
    \hat{\mathbf{w}}^* = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y} = \begin{pmatrix} 2 \\ 3 \\ -1 \end{pmatrix} \implies \hat{Y} = 2 + 3X_1 - X_2
    $$

    - 训练集预测值为 $\hat{\mathbf{y}} = (1, 5, 3, 7)^T$，残差为 $(1, -1, -1, 1)^T$，故 $\text{MSE} = \frac{1^2+(-1)^2+(-1)^2+1^2}{4} = \mathbf{1.0}$．
    - 新样本 $(1, 3, 2)^T$ 的预测值：$\hat{Y} = 2 + 3(3) - 1(2) = \mathbf{9}$．

    **2. 梯度下降法（$\nabla E = \mathbf{X}^T(\hat{\mathbf{y}} - \mathbf{y})$，$\eta = 0.05$）**
    - **第 1 轮**：$\hat{\mathbf{y}}^{(0)} = \mathbf{0}$，$\mathbf{e}^{(0)} = -\mathbf{y} = (-2, -4, -2, -8)^T$，梯度 $\nabla E^{(0)} = -\mathbf{X}^T\mathbf{y} = (-16, -22, -14)^T$：

    $$
    \hat{\mathbf{w}}^{(1)} = \mathbf{0} - 0.05\begin{pmatrix} -16 \\ -22 \\ -14 \end{pmatrix} = \begin{pmatrix} 0.8 \\ 1.1 \\ 0.7 \end{pmatrix}
    $$

    - **第 2 轮**：$\hat{\mathbf{y}}^{(1)} = \mathbf{X}\hat{\mathbf{w}}^{(1)} = (1.5, 1.9, 3.3, 3.7)^T$，$\mathbf{e}^{(1)} = \hat{\mathbf{y}}^{(1)} - \mathbf{y} = (-0.5, -2.1, 1.3, -4.3)^T$，梯度 $\nabla E^{(1)} = \mathbf{X}^T\mathbf{e}^{(1)} = (-5.6, -9.4, -2.2)^T$：

    $$
    \hat{\mathbf{w}}^{(2)} = \begin{pmatrix} 0.8 \\ 1.1 \\ 0.7 \end{pmatrix} - 0.05\begin{pmatrix} -5.6 \\ -9.4 \\ -2.2 \end{pmatrix} = \begin{pmatrix} 1.08 \\ 1.57 \\ 0.81 \end{pmatrix}
    $$

??? example "例题 2（3.3 对数几率回归）：梯度上升法 + 牛顿法（点击展开解析）"
    **题目**：给定如下二分类训练数据集，设增广参数 $\boldsymbol{\beta} = (\beta_0, \beta_1, \beta_2)^T$，初值 $\boldsymbol{\beta}^{(0)} = (0, 0, 0)^T$（保留 4 位小数）：

    | 样本编号 | $X_1$ | $X_2$ | $Y$ |
    | :---: | :---: | :---: | :---: |
    | 1 | $1$ | $1$ | $1$ |
    | 2 | $2$ | $0$ | $1$ |
    | 3 | $0$ | $1$ | $0$ |
    | 4 | $-1$ | $0$ | $0$ |

    1. **梯度上升法**：取学习率 $\eta = 1$，执行 2 轮迭代求 $\boldsymbol{\beta}^{(1)}, \boldsymbol{\beta}^{(2)}$；
    2. **牛顿法**：从 $\boldsymbol{\beta}^{(0)} = \mathbf{0}$ 出发执行 1 轮迭代求 $\boldsymbol{\beta}_{\text{Newton}}^{(1)}$．

    ---

    **参考解析**：

    构建增广矩阵 $\mathbf{X} = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 0 \\ 1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}$，$\mathbf{y} = \begin{pmatrix} 1 \\ 1 \\ 0 \\ 0 \end{pmatrix}$．
    起手试探 $\boldsymbol{\beta}^{(0)} = \mathbf{0}$ 时，$\mathbf{p}^{(0)} = (0.5, 0.5, 0.5, 0.5)^T$，$\mathbf{y} - \mathbf{p}^{(0)} = (0.5, 0.5, -0.5, -0.5)^T$，算得初始对数似然梯度：

    $$
    \nabla l(\mathbf{0}) = \mathbf{X}^T(\mathbf{y} - \mathbf{p}^{(0)}) = \begin{pmatrix} 0 \\ 2 \\ 0 \end{pmatrix} \neq \mathbf{0}
    $$

    **1. 梯度上升法（$\eta = 1$）**
    - **第 1 轮**：$\boldsymbol{\beta}^{(1)} = \mathbf{0} + 1 \cdot (0, 2, 0)^T = (0,\; 2,\; 0)^T$．
    - **第 2 轮**：
      - $\mathbf{z}^{(1)} = \mathbf{X}\boldsymbol{\beta}^{(1)} = (2,\; 4,\; 0,\; -2)^T$；
      - 利用对称性 $\sigma(-2) = 1 - \sigma(2)$，得 $\mathbf{p}^{(1)} \approx (0.8808,\; 0.9820,\; 0.5000,\; 0.1192)^T$；
      - $\mathbf{y} - \mathbf{p}^{(1)} = (0.1192,\; 0.0180,\; -0.5000,\; -0.1192)^T$；
      - 梯度 $\nabla l(\boldsymbol{\beta}^{(1)}) = \mathbf{X}^T(\mathbf{y} - \mathbf{p}^{(1)}) = (-0.4820,\; 0.2744,\; -0.3808)^T$；
      - 更新得 $\boldsymbol{\beta}^{(2)} = (0, 2, 0)^T + (-0.4820, 0.2744, -0.3808)^T = \mathbf{(-0.4820,\; 2.2744,\; -0.3808)^T}$．

    **2. 牛顿法（1 轮迭代，最小化负对数似然 $\ell$）**
    - 一阶导数 $\nabla \ell(\mathbf{0}) = -\nabla l(\mathbf{0}) = (0, -2, 0)^T$．
    - 海森矩阵 $\mathbf{H}(\mathbf{0}) = 0.25\,\mathbf{X}^T\mathbf{X}$，其中 $\mathbf{X}^T\mathbf{X} = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 6 & 1 \\ 2 & 1 & 2 \end{pmatrix}$．
    - **免小数求逆技巧**：设更新量 $\boldsymbol{\Delta} = \boldsymbol{\beta}^{(1)} - \mathbf{0}$，由 $\mathbf{H}(\mathbf{0})\boldsymbol{\Delta} = -\nabla \ell(\mathbf{0})$ 两边同乘 $4$ 得整数方程组 $\mathbf{X}^T\mathbf{X}\boldsymbol{\Delta} = (0, 8, 0)^T$：

    $$
    \begin{cases} 4\Delta_0 + 2\Delta_1 + 2\Delta_2 = 0 \\ 2\Delta_0 + 6\Delta_1 + \Delta_2 = 8 \\ 2\Delta_0 + \Delta_1 + 2\Delta_2 = 0 \end{cases} \implies \Delta_2 = 0,\; \Delta_1 = 1.6,\; \Delta_0 = -0.8
    $$

    - 故牛顿法第 1 轮结果为 $\boldsymbol{\beta}_{\text{Newton}}^{(1)} = \mathbf{(-0.8,\; 1.6,\; 0)^T}$．

??? example "例题 3（3.4 LDA）：二维 6 样本完整手算闭环（点击展开解析）"
    **题目**：给定二维二分类原始训练样本：
    - 第 0 类（$y = 0$）：$\mathbf{x}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix},\; \mathbf{x}_2 = \begin{bmatrix} 2 \\ 3 \end{bmatrix},\; \mathbf{x}_3 = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$
    - 第 1 类（$y = 1$）：$\mathbf{x}_4 = \begin{bmatrix} 5 \\ 7 \end{bmatrix},\; \mathbf{x}_5 = \begin{bmatrix} 8 \\ 9 \end{bmatrix},\; \mathbf{x}_6 = \begin{bmatrix} 5 \\ 8 \end{bmatrix}$

    求 LDA 最优投影方向 $\mathbf{w}$、判别阈值，并对新样本 $\mathbf{x}_{\text{test}} = \begin{bmatrix} 4 \\ 6 \end{bmatrix}$ 进行分类．

    ---

    **参考解析**：

    1. **算两类均值向量**：

    $$
    \boldsymbol{\mu}_0 = \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \qquad \boldsymbol{\mu}_1 = \begin{bmatrix} 6 \\ 8 \end{bmatrix}
    $$

    2. **去中心化并算类内散度矩阵**（用 $\mathbf{D}_k\mathbf{D}_k^T$ 速算）：
       - 第 0 类：$\mathbf{D}_0 = \begin{bmatrix} -1 & 0 & 1 \\ -1 & 1 & 0 \end{bmatrix} \implies \boldsymbol{\Sigma}_0 = \mathbf{D}_0\mathbf{D}_0^T = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$
       - 第 1 类：$\mathbf{D}_1 = \begin{bmatrix} -1 & 2 & -1 \\ -1 & 1 & 0 \end{bmatrix} \implies \boldsymbol{\Sigma}_1 = \mathbf{D}_1\mathbf{D}_1^T = \begin{bmatrix} 6 & 3 \\ 3 & 2 \end{bmatrix}$

    3. **求总类内散度矩阵 $\mathbf{S}_w$ 及逆矩阵**：

    $$
    \mathbf{S}_w = \boldsymbol{\Sigma}_0 + \boldsymbol{\Sigma}_1 = \begin{bmatrix} 8 & 4 \\ 4 & 4 \end{bmatrix}, \qquad \det(\mathbf{S}_w) = 16 \implies \mathbf{S}_w^{-1} = \begin{bmatrix} 0.25 & -0.25 \\ -0.25 & 0.50 \end{bmatrix}
    $$

    4. **求最优投影方向 $\mathbf{w}$**：

    $$
    \mathbf{w} = \mathbf{S}_w^{-1}(\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1) = \begin{bmatrix} 0.25 & -0.25 \\ -0.25 & 0.50 \end{bmatrix}\begin{bmatrix} -4 \\ -6 \end{bmatrix} = \begin{bmatrix} 0.5 \\ -2 \end{bmatrix}
    $$

    5. **算阈值并分类**：
       - $y_0 = \mathbf{w}^T\boldsymbol{\mu}_0 = -3$，$y_1 = \mathbf{w}^T\boldsymbol{\mu}_1 = -13$，中点阈值 $y^* = \frac{-3 + (-13)}{2} = -8$．
       - 新样本投影 $y_{\text{test}} = 0.5(4) - 2(6) = -10 < -8$（离 $y_1 = -13$ 更近），故判定 $\mathbf{x}_{\text{test}}$ 属于 **第 1 类（$y = 1$）**．

## 参考资料

- 周志华，《机器学习》，清华大学出版社，第 3 章．
