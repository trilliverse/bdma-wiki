# 计算练习（14 题）

!!! info "刷题说明"
    - **覆盖范围**：第 2–8 章，共 14 道手算练习．
    - **使用建议**：所有题目默认**折叠参考答案**，建议拿草稿纸与科学计算器先独立完整手算，再展开核对步骤与验算口诀．
    - **配套工具**：公式遗忘请查 [公式速查与常见错误](cheatsheet.md)，计算器操作与开放题模板请看 [开放题模板与计算器实战](exam-guide.md)．

## 一、第 2 章：性能度量（1 题）

### 题 1：混淆矩阵、P、R、F₁、ROC 曲线与 AUC

某二分类模型对 5 个测试样本预测为正例的得分及真实标记如下：

| 样本编号 | 1 | 2 | 3 | 4 | 5 |
| ----- | ----- | ----- | ----- | ----- | ----- |
| 预测得分 | $0.9$ | $0.8$ | $0.6$ | $0.4$ | $0.2$ |
| 真实标记 | $+$ | $+$ | $-$ | $+$ | $-$ |

1. 取阈值 $0.5$（得分 $\ge 0.5$ 判为正例），求 $TP, FN, FP, TN$ 及精度 $\text{acc}$、查准率 $P$、查全率 $R$ 与 $F_1$；

2. 写出 ROC 曲线全部折点坐标 $(FPR, TPR)$，并分别用**几何面积法**与**排序配对法**计算 $\text{AUC}$．

??? success "点击展开参考答案与解析"
    **1. 阈值 $0.5$ 时的混淆矩阵与指标**

    * 预测为正例：样本 1, 2, 3（其中 1, 2 为真，3 为假）；预测为反例：样本 4, 5（其中 4 为真，5 为假）．
    * $TP = 2,\; FP = 1,\; FN = 1,\; TN = 1$．
    * $\text{acc} = \frac{2+1}{5} = 0.6$；$P = \frac{2}{3} \approx 0.6667$；$R = \frac{2}{3} \approx 0.6667$；$F_1 = \frac{2PR}{P+R} = \frac{2}{3} \approx 0.6667$．

    **2. ROC 折点坐标与 AUC**

    * 正例数 $m^+ = 3$（步长 $\Delta TPR = \frac{1}{3}$），反例数 $m^- = 2$（步长 $\Delta FPR = \frac{1}{2}$）．
    * 按得分从高到低（$+, +, -, +, -$）移动，折点为：

    $$
    (0,0) \to \left(0, \frac{1}{3}\right) \to \left(0, \frac{2}{3}\right) \to \left(\frac{1}{2}, \frac{2}{3}\right) \to \left(\frac{1}{2}, 1\right) \to (1, 1)
    $$

    * **几何面积法**：$\text{AUC} = \frac{1}{2} \times \frac{2}{3} + \frac{1}{2} \times 1 = \frac{1}{3} + \frac{1}{2} = \mathbf{\frac{5}{6}} \approx 0.8333$．
    * **排序配对法验算**：共 $3 \times 2 = 6$ 对「(正, 反)」，仅 $(4, 3)$ 这一对正例得分低于反例，其余 5 对均正例高于反例，故 $\text{AUC} = \frac{5}{6}$，验算一致．

## 二、第 3 章：线性模型（4 题）

### 题 2：多元线性回归（满秩正规方程求解）

给定某商铺 5 条运营数据，建立多元线性回归模型 $\hat{Y} = w_0 + w_1 X_1 + w_2 X_2$：

| 样本编号 | $X_1$ | $X_2$ | $Y$ |
| ----- | ----- | ----- | ----- |
| 1 | $1$ | $1$ | $7$ |
| 2 | $1$ | $-1$ | $3$ |
| 3 | $-1$ | $1$ | $5$ |
| 4 | $-1$ | $-1$ | $1$ |
| 5 | $0$ | $0$ | $4$ |

1. 写出增广特征矩阵 $\mathbf{X}$（全 $1$ 列置首列）与标签向量 $\mathbf{y}$；

2. 求 $\mathbf{A} = \mathbf{X}^T\mathbf{X}$、$\mathbf{A}^{-1}$ 及最优参数 $\hat{\mathbf{w}}^*$；

3. 计算训练集 $\text{MSE}$，并预测 $(X_1, X_2) = (2, 1)$ 的输出值．

??? success "点击展开参考答案与解析"
    1. **增广矩阵**：

        $$
        \mathbf{X} = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & -1 \\ 1 & -1 & 1 \\ 1 & -1 & -1 \\ 1 & 0 & 0 \end{pmatrix}, \qquad \mathbf{y} = \begin{pmatrix} 7 \\ 3 \\ 5 \\ 1 \\ 4 \end{pmatrix}
        $$

    2. **正规方程求解**：

        $$
        \mathbf{A} = \mathbf{X}^T\mathbf{X} = \begin{pmatrix} 5 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 4 \end{pmatrix}, \qquad \mathbf{A}^{-1} = \begin{pmatrix} 0.2 & 0 & 0 \\ 0 & 0.25 & 0 \\ 0 & 0 & 0.25 \end{pmatrix}, \qquad \mathbf{X}^T\mathbf{y} = \begin{pmatrix} 20 \\ 4 \\ 8 \end{pmatrix}
        $$

        $$
        \hat{\mathbf{w}}^* = \mathbf{A}^{-1}\mathbf{X}^T\mathbf{y} = \begin{pmatrix} 4 \\ 1 \\ 2 \end{pmatrix} \implies \hat{Y} = 4 + X_1 + 2X_2
        $$

    3. **MSE 与预测**：代入 5 条样本残差全为 $0$，故 $\text{MSE} = \mathbf{0}$；新样本 $(1, 2, 1)^T$ 预测值 $\hat{Y} = 4 + 2 + 2 = \mathbf{8}$．

### 题 3：多元线性回归（XᵀX 不可逆、岭回归与梯度下降）

给定 2 条无截距线性回归样本（$\hat{Y} = w_1 X_1 + w_2 X_2$）：样本 1 为 $(1, 1) \to 2$，样本 2 为 $(2, 2) \to 4$．

1. 验证 $\mathbf{X}^T\mathbf{X}$ 不可逆，并取正则化系数 $\lambda = 1$，用**岭回归**求最优参数 $\mathbf{w}_{\text{ridge}}^*$；

2. 设误差函数 $E(\mathbf{w}) = \frac{1}{2}\Vert{}\mathbf{X}\mathbf{w} - \mathbf{y}\Vert{}^2$，初值 $\mathbf{w}^{(0)} = (0, 0)^T$，学习率 $\eta = 0.05$，用**梯度下降法**完成 2 轮迭代求 $\mathbf{w}^{(1)}, \mathbf{w}^{(2)}$．

??? success "点击展开参考答案与解析"
    $\mathbf{X} = \begin{pmatrix} 1 & 1 \\ 2 & 2 \end{pmatrix}$，$\mathbf{y} = \begin{pmatrix} 2 \\ 4 \end{pmatrix}$，$\mathbf{X}^T\mathbf{X} = \begin{pmatrix} 5 & 5 \\ 5 & 5 \end{pmatrix}$，$\mathbf{X}^T\mathbf{y} = \begin{pmatrix} 10 \\ 10 \end{pmatrix}$．

    1. **岭回归（注意加号 $+\lambda\mathbf{I}$）**：
       $\det(\mathbf{X}^T\mathbf{X}) = 25 - 25 = 0$，故不可逆．加入 $\lambda = 1$：

        $$
        \mathbf{X}^T\mathbf{X} + \mathbf{I} = \begin{pmatrix} 6 & 5 \\ 5 & 6 \end{pmatrix} \implies (\mathbf{X}^T\mathbf{X} + \mathbf{I})^{-1} = \frac{1}{11}\begin{pmatrix} 6 & -5 \\ -5 & 6 \end{pmatrix}
        $$

        $$
        \mathbf{w}_{\text{ridge}}^* = \frac{1}{11}\begin{pmatrix} 6 & -5 \\ -5 & 6 \end{pmatrix}\begin{pmatrix} 10 \\ 10 \end{pmatrix} = \begin{pmatrix} \frac{10}{11} \\ \frac{10}{11} \end{pmatrix} \approx \begin{pmatrix} \mathbf{0.9091} \\ \mathbf{0.9091} \end{pmatrix}
        $$

    2. **梯度下降法（$\nabla E = \mathbf{X}^T(\mathbf{X}\mathbf{w} - \mathbf{y})$，$\eta = 0.05$）**：
        * 第 1 轮：$\nabla E^{(0)} = -\mathbf{X}^T\mathbf{y} = (-10, -10)^T \implies \mathbf{w}^{(1)} = \mathbf{0} - 0.05(-10, -10)^T = \mathbf{(0.5,\; 0.5)^T}$．
        * 第 2 轮：$\hat{\mathbf{y}}^{(1)} = (1, 2)^T$，$\hat{\mathbf{y}}^{(1)} - \mathbf{y} = (-1, -2)^T$，$\nabla E^{(1)} = \mathbf{X}^T(-1, -2)^T = (-5, -5)^T \implies \mathbf{w}^{(2)} = (0.5, 0.5)^T - 0.05(-5, -5)^T = \mathbf{(0.75,\; 0.75)^T}$．

### 题 4：对数几率回归（梯度上升法 + 牛顿法）

给定如下 4 条二分类样本，设增广参数 $\boldsymbol{\beta} = (\beta_0, \beta_1, \beta_2)^T$，初值 $\boldsymbol{\beta}^{(0)} = (0, 0, 0)^T$（保留 4 位小数）：

| 编号 | $X_1$ | $X_2$ | $Y$ |
| ----- | ----- | ----- | ----- |
| 1 | $1$ | $2$ | $1$ |
| 2 | $2$ | $1$ | $1$ |
| 3 | $-1$ | $0$ | $0$ |
| 4 | $0$ | $-1$ | $0$ |

1. 采用**牛顿法**（最小化负对数似然 $\ell(\boldsymbol{\beta})$）完成 1 轮迭代，求 $\boldsymbol{\beta}_{\text{Newton}}^{(1)}$；

2. 取学习率 $\eta = 0.5$，采用**梯度上升法**完成 1 轮迭代求 $\boldsymbol{\beta}_{\text{GA}}^{(1)}$，并用第 1 问结果预测样本 $(1, 1)$ 的正类概率．

??? success "点击展开参考答案与解析"
    $\mathbf{X} = \begin{pmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{pmatrix}$，$\mathbf{y} = \begin{pmatrix} 1 \\ 1 \\ 0 \\ 0 \end{pmatrix}$．在 $\boldsymbol{\beta}^{(0)} = \mathbf{0}$ 处，$\mathbf{p}^{(0)} = (0.5, 0.5, 0.5, 0.5)^T$，$\mathbf{p}^{(0)} - \mathbf{y} = (-0.5, -0.5, 0.5, 0.5)^T$．

    $$
    \nabla \ell(\mathbf{0}) = \mathbf{X}^T(\mathbf{p}^{(0)} - \mathbf{y}) = \begin{pmatrix} 0 \\ -2 \\ -2 \end{pmatrix}
    $$

    1. **牛顿法 1 轮**：
       $\mathbf{X}^T\mathbf{X} = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 6 & 4 \\ 2 & 4 & 6 \end{pmatrix}$，$\mathbf{H}(\mathbf{0}) = 0.25\,\mathbf{X}^T\mathbf{X}$．
       解整数方程组 $\mathbf{X}^T\mathbf{X}\boldsymbol{\Delta} = -4\nabla\ell(\mathbf{0}) = (0, 8, 8)^T$：
       由对称性 $\Delta_1 = \Delta_2$，代入第一行 $4\Delta_0 + 4\Delta_1 = 0 \implies \Delta_0 = -\Delta_1$；代入第二行 $2(-\Delta_1) + 10\Delta_1 = 8 \implies \Delta_1 = 1,\; \Delta_2 = 1,\; \Delta_0 = -1$．
       故 $\boldsymbol{\beta}_{\text{Newton}}^{(1)} = \mathbf{(-1,\; 1,\; 1)^T}$．
    2. **梯度上升法 1 轮与预测**：
        * $\nabla l(\mathbf{0}) = -\nabla\ell(\mathbf{0}) = (0, 2, 2)^T \implies \boldsymbol{\beta}_{\text{GA}}^{(1)} = \mathbf{0} + 0.5(0, 2, 2)^T = \mathbf{(0,\; 1,\; 1)^T}$．
        * 用牛顿法结果预测 $(1, 1, 1)^T$：$z = -1 + 1 + 1 = 1 \implies p = \sigma(1) \approx \mathbf{0.7311} > 0.5$，判为正类（$Y = 1$）．

### 题 5：线性判别分析（LDA）

给定二维二分类原始训练样本：

* 第 0 类：$X_0 = \left\{ \begin{bmatrix} 1 \\ 2 \end{bmatrix},\; \begin{bmatrix} 3 \\ 4 \end{bmatrix} \right\}$

* 第 1 类：$X_1 = \left\{ \begin{bmatrix} 5 \\ 2 \end{bmatrix},\; \begin{bmatrix} 7 \\ 0 \end{bmatrix} \right\}$

求 LDA 最优投影方向 $\mathbf{w}$、判别阈值 $y^*$，并对新样本 $\mathbf{x}_{\text{test}} = \begin{bmatrix} 4 \\ 3 \end{bmatrix}$ 分类．

??? success "点击展开参考答案与解析"
    1. **两类均值**：$\boldsymbol{\mu}_0 = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$，$\boldsymbol{\mu}_1 = \begin{bmatrix} 6 \\ 1 \end{bmatrix}$．
    2. **类内散度矩阵（不补全 $1$ 列）**：
        * $\mathbf{D}_0 = \begin{bmatrix} -1 & 1 \\ -1 & 1 \end{bmatrix} \implies \boldsymbol{\Sigma}_0 = \mathbf{D}_0\mathbf{D}_0^T = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$；
        * $\mathbf{D}_1 = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix} \implies \boldsymbol{\Sigma}_1 = \mathbf{D}_1\mathbf{D}_1^T = \begin{bmatrix} 2 & -2 \\ -2 & 2 \end{bmatrix}$．
    3. **总类内散度矩阵及逆矩阵**：

        $$
        \mathbf{S}_w = \boldsymbol{\Sigma}_0 + \boldsymbol{\Sigma}_1 = \begin{bmatrix} 4 & 0 \\ 0 & 4 \end{bmatrix} \implies \mathbf{S}_w^{-1} = \begin{bmatrix} 0.25 & 0 \\ 0 & 0.25 \end{bmatrix}
        $$

    4. **最优投影方向**：

        $$
        \mathbf{w} = \mathbf{S}_w^{-1}(\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1) = \begin{bmatrix} 0.25 & 0 \\ 0 & 0.25 \end{bmatrix}\begin{bmatrix} -4 \\ 2 \end{bmatrix} = \begin{bmatrix} \mathbf{-1} \\ \mathbf{0.5} \end{bmatrix}
        $$

    5. **阈值与分类**：$y_0 = \mathbf{w}^T\boldsymbol{\mu}_0 = -0.5$，$y_1 = \mathbf{w}^T\boldsymbol{\mu}_1 = -5.5$，中点阈值 $y^* = -3.0$．新样本投影 $y_{\text{test}} = -1(4) + 0.5(3) = -2.5 > -3.0$（离 $y_0 = -0.5$ 更近），故判为 **第 0 类**．

## 三、第 4 章：决策树（3 题）

### 题 6：ID3、C4.5 与 CART 根节点选择

给定如下 6 条贷款审批离散数据集（保留 4 位小数）：

| 编号 | 有房 | 工作 | 信用 | 批贷 |
| ----- | ----- | ----- | ----- | ----- |
| 1 | 是 | 稳定 | 优 | 是 |
| 2 | 否 | 稳定 | 良 | 是 |
| 3 | 否 | 临时 | 差 | 否 |
| 4 | 是 | 临时 | 良 | 是 |
| 5 | 否 | 稳定 | 差 | 否 |
| 6 | 否 | 临时 | 良 | 否 |

分别采用 **ID3**、**C4.5（含两步启发式）** 与 **CART** 选出根节点划分属性．

??? success "点击展开参考答案与解析"
    根节点 3 是 3 否，$\text{Ent}(D) = 1.0000$，$\text{Gini}(D) = 0.5000$．

    1. **ID3（信息增益取大）**：
        * **有房**：是(2是0否，熵 $0$)、否(1是3否，熵 $0.8113$) $\implies \text{Gain} = 1 - \frac{4}{6}(0.8113) = 0.4591$；
        * **工作**：稳定(2是1否，熵 $0.9183$)、临时(1是2否，熵 $0.9183$) $\implies \text{Gain} = 1 - 0.9183 = 0.0817$；
        * **信用**：优(1是0否，熵 $0$)、良(2是1否，熵 $0.9183$)、差(0是2否，熵 $0$) $\implies \text{Gain} = 1 - \frac{3}{6}(0.9183) = \mathbf{0.5409}$．
        * **ID3 选：信用**．
    2. **C4.5（先高于平均，再选增益率最大）**：
        * 平均信息增益 $= \frac{0.4591 + 0.0817 + 0.5409}{3} = 0.3606$，高于平均的是 **有房** 与 **信用**．
        * $\text{IV}(\text{有房}) = 0.9183 \implies \text{Gain\_ratio}(\text{有房}) = \frac{\text{Gain}(\text{有房})}{\text{IV}(\text{有房})} = \mathbf{0.5000}$；
        * $\text{IV}(\text{信用}) = -\frac{1}{6}\log_2\frac{1}{6} - \frac{3}{6}\log_2\frac{3}{6} - \frac{2}{6}\log_2\frac{2}{6} = 1.4591 \implies \text{Gain\_ratio}(\text{信用}) = \frac{0.5409}{1.4591} = 0.3707$．
        * **C4.5 选：有房**．
    3. **CART（基尼指数取小）**：
        * $\text{Gini\_index}(\text{有房}) = \frac{2}{6}(0) + \frac{4}{6}(\frac{3}{8}) = 0.2500$；
        * $\text{Gini\_index}(\text{工作}) = 0.4444$；
        * 信用的三个候选二分中，单独分出「优」「良」「差」对应的基尼指数分别为 $0.4000$、$0.4444$、$0.2500$．
        * **CART 结果**：信用（差与其余）和有房并列最优，基尼指数都是 $0.2500$．若按信用分为三支，可得 $0.2222$，但这是多叉划分．

### 题 7：连续值二分法 + 预剪枝与后剪枝判定

1. **连续值二分**：已知 4 条样本在连续属性「月收入」上的取值及标签为 $(6, -),\; (10, -),\; (14, +),\; (18, +)$，用二分法求候选划分点集合与最优划分点．

2. **剪枝判定**：某决策树根节点划分为「爱运动」，训练集中「是」占 $3/5$、验证集共 4 条样本．

   * 划分前（单叶节点判「是」）：验证集正确 $1/4$；

   * 仅按「爱运动」划分（两叶节点）：验证集正确 $1/4$；

   * 在「爱运动=是」分支下继续按「爱学习」划分（完整树）：验证集正确 $2/4$．
     分别给出**预剪枝**与**后剪枝**的最终树结构及验证集精度．

??? success "点击展开参考答案与解析"
    1. **连续值二分**：排序去重后候选划分点 $T_a = \{8,\; 12,\; 16\}$．取 $t = 12$ 时，左支 $\le 12$ 为 2 负（熵 $0$），右支 $> 12$ 为 2 正（熵 $0$），$\text{Gain}(D, a, 12) = 1.0000$ 达到最大，故最优划分点为 $t = 12$．
    2. **剪枝判定**：
        * **预剪枝（自顶向下）**：根节点划分前验证精度 $25\%$，划分后仍为 $25\%$（未严格提升），故**禁止划分**，最终为**单叶节点**，验证精度 $25\%$（体现预剪枝的欠拟合风险）．
        * **后剪枝（自底向上）**：完整树初始验证精度 $50\%$；试剪底层「爱学习」降至 $25\%$（不剪）；试剪根节点降至 $25\%$（不剪）．故保留**完整树**，验证精度 $50\%$．

### 题 8：决策树缺失值处理（含训练分流与测试预测）

已知含缺失值（`-`）的 6 条样本，初始权重 $w_x = 1$：
1(A=1, +), 2(A=1, +), 3(A=0, -), 4(A=0, -), 5(A=-, +), 6(A=-, -)．

1. 计算属性 $A$ 的 $\rho, \tilde{p}_k, \tilde{r}_v$ 与信息增益 $\text{Gain}(D, A)$；

2. 按 $A$ 划分后，写出样本 5、6 进入 $A=1$ 和 $A=0$ 子节点的权重，并做权重守恒验算．

??? success "点击展开参考答案与解析"
    1. 无缺失子集 $\tilde{D} = \{1, 2, 3, 4\}$，权重和 $4$，总权重 $6 \implies \rho = \frac{4}{6} = \frac{2}{3}$；$\tilde{p}_+ = 0.5, \tilde{p}_- = 0.5 \implies \text{Ent}(\tilde{D}) = 1$；$\tilde{r}_{A=1} = 0.5$（熵 $0$），$\tilde{r}_{A=0} = 0.5$（熵 $0$）．故 $\text{Gain}(D, A) = \frac{2}{3} \times (1 - 0) = \mathbf{\frac{2}{3}} \approx 0.6667$．
    2. 样本 5 和 6 同时进入 $A=1$ 与 $A=0$ 两个子节点，在每个子节点中的新权重均为 $\tilde{r}_v \cdot w_x = 0.5 \times 1 = \mathbf{0.5}$．守恒验算：$0.5 + 0.5 = 1$，无漏失．

## 四、第 5 章：神经网络（2 题）

### 题 9：单层感知机迭代训练

给定 3 条样本：$\mathbf{x}_1 = (1, 2)^T, y_1 = 1$；$\mathbf{x}_2 = (2, 1)^T, y_2 = 1$；$\mathbf{x}_3 = (0, 1)^T, y_3 = 0$．感知机输出 $\hat{y} = 1$（当 $w_1 x_1 + w_2 x_2 + b \ge 0$ 时），否则为 $0$．初值 $w_1=0, w_2=0, b=0$，学习率 $\eta = 1$．按编号顺序循环遍历，求使全部样本分类正确的 $(w_1, w_2, b)$．

??? success "点击展开参考答案与解析"
    更新规则：$\Delta \mathbf{w} = \eta(y - \hat{y})\mathbf{x}$，$\Delta b = \eta(y - \hat{y})$．

    * **第 1 轮**：
        * 样本 1：$0 \ge 0 \implies \hat{y}=1$（对，不更新）；
        * 样本 2：$0 \ge 0 \implies \hat{y}=1$（对，不更新）；
        * 样本 3：$0 \ge 0 \implies \hat{y}=1 \neq 0$（错，更新）：$\mathbf{w} = (0,0) - (0,1) = (0, -1)$，$b = -1$．
    * **第 2 轮**：
        * 样本 1：$0(1) - 1(2) - 1 = -3 < 0 \implies \hat{y}=0 \neq 1$（错，更新）：$\mathbf{w} = (1, 1),\; b = 0$；
        * 样本 2：$1(2) + 1(1) + 0 = 3 \ge 0 \implies \hat{y}=1$（对）；
        * 样本 3：$1(0) + 1(1) + 0 = 1 \ge 0 \implies \hat{y}=1 \neq 0$（错，更新）：$\mathbf{w} = (1, 0),\; b = -1$．
    * **第 3 轮验算**：样本 1 得 $1-1=0 \ge 0$（对）；样本 2 得 $2-1=1 \ge 0$（对）；样本 3 得 $0-1=-1 < 0$（对）．
    * **全部正确，收敛参数为 $(w_1, w_2, b) = (1,\; 0,\; -1)$**．

### 题 10：2-2-1 单隐层 BP 神经网络（带非零阈值）

考虑 2-2-1 单隐层前馈网络（减阈值形式，隐层/输出层均用 Sigmoid 激活函数），误差函数 $E = \frac{1}{2}(\hat{y} - y)^2$，学习率 $\eta = 0.5$．输入 $\mathbf{x} = (1, 2)^T$，真实标记 $y = 1$，初始参数：

* $v_{11} = 0.2,\; v_{21} = 0.1,\; v_{12} = -0.2,\; v_{22} = 0.3$；$\gamma_1 = 0.4,\; \gamma_2 = 0.4$；

* $w_{11} = 0.4,\; w_{21} = -0.4$；$\theta = 0$．

求前向输出 $\hat{y}$、误差 $E$、各层净梯度，并完成一轮全部权值与阈值更新．

??? success "点击展开参考答案与解析"
    **1. 前向传播与误差**

    * $\alpha_1 = 0.2(1)+0.1(2) = 0.4 \implies b_1 = \sigma(0.4 - 0.4) = \mathbf{0.5}$；
    * $\alpha_2 = -0.2(1)+0.3(2) = 0.4 \implies b_2 = \sigma(0.4 - 0.4) = \mathbf{0.5}$；
    * $\beta = 0.4(0.5) - 0.4(0.5) = 0 \implies \hat{y} = \sigma(0 - 0) = \mathbf{0.5}$；
    * $E = \frac{1}{2}(0.5 - 1)^2 = \mathbf{0.125}$．

    **2. 反向净梯度（统一净偏导写法）**

    * 输出层：$\frac{\partial E}{\partial \beta} = (0.5 - 1)(0.5)(0.5) = \mathbf{-0.125}$（教材 $g_1 = +0.125$）；
    * 隐含层：

    $$
    \frac{\partial E}{\partial \alpha_1} = (-0.125)(0.4)(0.25) = \mathbf{-0.0125}, \qquad \frac{\partial E}{\partial \alpha_2} = (-0.125)(-0.4)(0.25) = \mathbf{+0.0125}
    $$

    **3. 参数梯度与更新（全网统一 $\text{新值} = \text{旧值} - 0.5 \times \text{偏导}$）**

    * 隐 $\to$ 输出：$\frac{\partial E}{\partial w_{11}} = \frac{\partial E}{\partial w_{21}} = -0.0625$，$\frac{\partial E}{\partial \theta} = +0.125$
      $\implies w_{11}^{\text{新}} = \mathbf{0.43125},\; w_{21}^{\text{新}} = \mathbf{-0.36875},\; \theta^{\text{新}} = \mathbf{-0.0625}$．
    * 隐层阈值：$\frac{\partial E}{\partial \gamma_1} = +0.0125,\; \frac{\partial E}{\partial \gamma_2} = -0.0125 \implies \gamma_1^{\text{新}} = \mathbf{0.39375},\; \gamma_2^{\text{新}} = \mathbf{0.40625}$．
    * 输入 $\to$ 隐层：$\frac{\partial E}{\partial v_{11}} = -0.0125,\; \frac{\partial E}{\partial v_{21}} = -0.025,\; \frac{\partial E}{\partial v_{12}} = +0.0125,\; \frac{\partial E}{\partial v_{22}} = +0.025$
      $\implies v_{11}^{\text{新}} = \mathbf{0.20625},\; v_{21}^{\text{新}} = \mathbf{0.1125},\; v_{12}^{\text{新}} = \mathbf{-0.20625},\; v_{22}^{\text{新}} = \mathbf{0.2875}$．

## 五、第 6 章：支持向量机（2 题）

### 题 11：SVM 原始问题直接求解

给定 3 个二维线性可分点：$\mathbf{x}_1 = (2, 2)^T\,(+1)$，$\mathbf{x}_2 = (3, 2)^T\,(+1)$，$\mathbf{x}_3 = (0, 0)^T\,(-1)$．利用**原始优化问题**求最大间隔分离超平面、决策函数、支持向量与总几何间隔 $\gamma$．

??? success "点击展开参考答案与解析"
    原始约束：$2w_1 + 2w_2 + b \ge 1\;(1)$，$3w_1 + 2w_2 + b \ge 1\;(2)$，$b \le -1\;(3)$．

    * $(1)-(3)$ 得 $2w_1 + 2w_2 \ge 2 \implies w_1 + w_2 \ge 1$．由柯西不等式 $w_1^2 + w_2^2 \ge \frac{(w_1+w_2)^2}{2} \ge \frac{1}{2}$，当且仅当 $w_1 = w_2 = \frac{1}{2}$ 时取最小．
    * 代回 $(1),(3)$ 得 $b^* = -1$；验证 $(2)$：$3(0.5)+2(0.5)-1 = 1.5 \ge 1$ 成立．
    * **分离超平面**：$0.5 x_1 + 0.5 x_2 - 1 = 0$；**决策函数**：$f(\mathbf{x}) = \operatorname{sign}(0.5 x_1 + 0.5 x_2 - 1)$；**支持向量**：$\mathbf{x}_1, \mathbf{x}_3$；**总几何间隔**：$\gamma = \frac{2}{\Vert\mathbf{w}^*\Vert} = \mathbf{2\sqrt{2}}$．

### 题 12：SVM 对偶问题求解（含可行域边界退回）

同题 11 数据，改用**对偶问题**求解 $\boldsymbol{\alpha}^*$，还原 $\mathbf{w}^*, b^*$ 并做带符号间隔验算．

??? success "点击展开参考答案与解析"
    1. **标准对偶问题**：$\max_{\boldsymbol{\alpha}} \sum_{i=1}^3 \alpha_i - \frac{1}{2}\Vert\mathbf{w}\Vert^2$，s.t. $\alpha_1 + \alpha_2 - \alpha_3 = 0,\; \alpha_i \ge 0$．
    2. **消元化简**：$\alpha_3 = \alpha_1 + \alpha_2$，$\mathbf{w} = \alpha_1(2,2)^T + \alpha_2(3,2)^T - \alpha_3(0,0)^T = (2\alpha_1 + 3\alpha_2,\; 2\alpha_1 + 2\alpha_2)^T$．

        $$
        D(\alpha_1, \alpha_2) = 2\alpha_1 + 2\alpha_2 - \frac{1}{2}\big[(2\alpha_1+3\alpha_2)^2 + (2\alpha_1+2\alpha_2)^2\big]
        $$

    3. **求驻点**：令偏导为零解得 $\alpha_1 = 1.5,\; \alpha_2 = -1 < 0$（落于可行域外，退回边界令 $\alpha_2^* = 0$）．此时 $D(\alpha_1, 0) = 2\alpha_1 - 4\alpha_1^2 \implies \alpha_1^* = \frac{1}{4},\; \alpha_3^* = \frac{1}{4}$．
    4. **还原与验算**：$\mathbf{w}^* = \frac{1}{4}(2,2)^T = (0.5, 0.5)^T$；取 $\mathbf{x}_3 = (0,0)^T, y_3 = -1$ 得 $b^* = -1 - 0 = -1$．带符号验算：$y_1 f(\mathbf{x}_1) = 1$，$y_2 f(\mathbf{x}_2) = 1.5 \ge 1$，$y_3 f(\mathbf{x}_3) = 1$，全部满足．

## 六、第 7 章：贝叶斯分类器（1 题）

### 题 13：混合属性朴素贝叶斯（拉普拉斯修正 + 样本方差高斯密度）

给定 6 条苹果样本（颜色全局取值 $\{\text{红}, \text{黄}, \text{青}\}$，$N_1=3$；硬度全局取值 $\{\text{硬}, \text{软}\}$，$N_2=2$；甜度为连续属性）：

| 编号 | 颜色 | 硬度 | 甜度 | 类别 |
| ----- | ----- | ----- | ----- | ----- |
| 1 | 红 | 硬 | $12$ | 优质 |
| 2 | 红 | 硬 | $14$ | 优质 |
| 3 | 黄 | 硬 | $16$ | 优质 |
| 4 | 黄 | 软 | $6$ | 普通 |
| 5 | 青 | 软 | $9$ | 普通 |
| 6 | 青 | 硬 | $12$ | 普通 |

用带拉普拉斯修正的朴素贝叶斯（连续属性用无偏样本方差），预测 $\mathbf{x}_{\text{test}} = (\text{青}, \text{硬}, 13)$ 的类别．

??? success "点击展开参考答案与解析"
    1. **先验概率（$N=2$）**：$\hat{P}(\text{优质}) = \frac{3+1}{6+2} = 0.5$，$\hat{P}(\text{普通}) = 0.5$．
    2. **离散条件概率**：
        * $\hat{P}(\text{青} \mid \text{优质}) = \frac{0+1}{3+3} = \frac{1}{6} \approx 0.1667$；$\hat{P}(\text{硬} \mid \text{优质}) = \frac{3+1}{3+2} = 0.8$．
        * $\hat{P}(\text{青} \mid \text{普通}) = \frac{2+1}{3+3} = 0.5$；$\hat{P}(\text{硬} \mid \text{普通}) = \frac{1+1}{3+2} = 0.4$．
    3. **连续属性高斯密度（分母 $n-1 = 2$）**：
        * 优质：$\{12, 14, 16\} \implies \mu = 14,\; s^2 = \frac{4+0+4}{2} = 4 \implies \sigma = 2$：

            $$
            p(13 \mid \text{优质}) = \frac{1}{2\sqrt{2\pi}}e^{-\frac{(13-14)^2}{8}} \approx 0.1995 \times 0.8825 \approx \mathbf{0.1760}
            $$

        * 普通：$\{6, 9, 12\} \implies \mu = 9,\; s^2 = \frac{9+0+9}{2} = 9 \implies \sigma = 3$：

            $$
            p(13 \mid \text{普通}) = \frac{1}{3\sqrt{2\pi}}e^{-\frac{(13-9)^2}{18}} \approx 0.1330 \times 0.4111 \approx \mathbf{0.0547}
            $$

    4. **连乘比较**：
        * 优质：$0.5 \times 0.1667 \times 0.8 \times 0.1760 \approx \mathbf{0.0117}$；
        * 普通：$0.5 \times 0.5 \times 0.4 \times 0.0547 \approx \mathbf{0.0055}$．
        * 因 $0.0117 > 0.0055$，判为 **优质**．

## 七、第 8 章：集成学习（1 题）

### 题 14：AdaBoost 迭代与权重验算

给定 4 个一维样本：$(1, +1),\; (2, -1),\; (3, +1),\; (4, +1)$．弱分类器为单层阈值树桩，执行 AdaBoost 迭代直至训练集误分类点数为 $0$，写出每轮的 $h_t, \epsilon_t, \alpha_t, D_{t+1}$ 及最终强分类器 $H(x)$．

??? success "点击展开参考答案与解析"
    初始化 $D_1 = (\frac{1}{4}, \frac{1}{4}, \frac{1}{4}, \frac{1}{4})$．

    * **第 1 轮**：选 $h_1(x) = +1\;(x > 2.5),\; -1\;(x \le 2.5)$，仅分错样本 1（$(1, +1)$），$\epsilon_1 = \frac{1}{4}$，$\alpha_1 = \frac{1}{2}\ln 3 \approx \mathbf{0.5493}$．
      速算更新 $D_2$（分对除以 $1.5$，分错除以 $0.5$）：$D_2 = \left(\frac{1}{2},\; \frac{1}{6},\; \frac{1}{6},\; \frac{1}{6}\right)$（分错和 $=0.5$，分对和 $=0.5$）．
      *检验 $H_1$*：样本 1 仍错，继续．
    * **第 2 轮**：选 $h_2(x) = +1\;(x < 4.5)$，其余取 $-1$（训练样本全判 $+1$），仅分错样本 2（权重 $\frac{1}{6}$ 最小），$\epsilon_2 = \frac{1}{6}$，$\alpha_2 = \frac{1}{2}\ln 5 \approx \mathbf{0.8047}$．
      *检验 $f_2(x) = 0.5493 h_1(x) + 0.8047 h_2(x)$*：
        * 样本 1（真 $+1$）：$-0.5493 + 0.8047 = +0.2554 > 0$（对）；
        * 样本 2（真 $-1$）：$-0.5493 + 0.8047 = +0.2554 > 0$（**错！**）．继续．
      速算更新 $D_3$（分对除以 $\frac{5}{3}$，分错除以 $\frac{1}{3}$）：$D_3 = \left(\frac{3}{10},\; \frac{1}{2},\; \frac{1}{10},\; \frac{1}{10}\right)$．
    * **第 3 轮**：取 $h_3(x)=+1$（$x\le 1.5$），否则为 $-1$．只有样本 3、4 分错，$\epsilon_3=0.1+0.1=0.2$，小于重复使用 $h_1$ 的错误率 $0.3$．因此 $\alpha_3=\tfrac12\ln 4\approx0.6931$，$D_4=(3/16,5/16,1/4,1/4)$．

    最终分类器为

    $$
    H(x)=\operatorname{sign}\left(\tfrac12\ln(3)h_1(x)+\tfrac12\ln(5)h_2(x)+\tfrac12\ln(4)h_3(x)\right)
    $$

    按样本顺序，使用未舍入的系数得到加权得分约为 $(0.9486,-0.4377,0.6609,0.6609)$，符号与标签完全一致，训练误差为零．

## 参考资料

- 周志华，《机器学习》，清华大学出版社，第 2–8 章．
