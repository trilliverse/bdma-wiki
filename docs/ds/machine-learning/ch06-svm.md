# 第 6 章：支持向量机（SVM）

!!! info "本章定位"
    - **全书位置**：对应 [课程概览](index.md) 中**优化边界线（判别式阵营）的几何极值派**——放弃拟合全体样本的后验概率，只死磕离分界线最近的「支持向量」，追求最宽的分类间隔．

## 一、直觉破冰：为什么 SVM 只关心「边界上的几个点」？

第 3 章的对数几率回归和第 5 章的 BP 神经网络，在调参时都在照顾**每一个**训练样本的误差；哪怕某个样本离分界线十万八千里，依然会对梯度产生拉扯．

SVM 换了一种极度干脆的几何思路：在能把两类样本分开的无数条直线中，**挑出那条离两边最近样本都最远的「最宽马路」（最大间隔超平面）**．马路越宽，对未来测试样本局部扰动的容忍度就越高，泛化能力就越强．

* **标签暗号**：采用 $\{-1, +1\}$ 符号体系，用乘积 $y_i(\mathbf{w}^T\mathbf{x}_i + b) > 0$ 统一表示正负两类均分对．
* **稀疏性**：最终决定这条马路位置的，仅仅是紧贴在马路两侧边缘的那几个样本——称为**支持向量（Support Vectors）**．把其余远离边界的样本全部删掉，超平面纹丝不动．

## 二、6.1 间隔与支持向量（原始优化问题）

在样本空间中，划分超平面由线性方程 $\mathbf{w}^T\mathbf{x} + b = 0$ 描述，样本空间中任意点 $\mathbf{x}$ 到超平面的几何距离为：

$$
r = \frac{\vert{}\mathbf{w}^T\mathbf{x} + b\vert{}}{\Vert{}\mathbf{w}\Vert{}}
$$

由于超平面方程两边同乘任意正数不改变平面本身，我们可以对 $(\mathbf{w}, b)$ 做尺度标定，令距离超平面最近的异类样本（支持向量）恰好满足 $\vert{}\mathbf{w}^T\mathbf{x} + b\vert{} = 1$，从而所有样本均满足：

$$
y_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1, \qquad i = 1, 2, \dots, m
$$

此时，两个异类支持向量到超平面的距离之和（即**总几何间隔**）化简为：

$$
\gamma = \frac{2}{\Vert{}\mathbf{w}\Vert{}}
$$

*(注意：单个支持向量到超平面的距离是 $\frac{\gamma}{2} = \frac{1}{\Vert{}\mathbf{w}\Vert{}}$，不是 $\gamma$！)*

最大化总几何间隔 $\frac{2}{\Vert{}\mathbf{w}\Vert{}}$ 等价于最小化 $\Vert{}\mathbf{w}\Vert{}^2$，于是得到 **SVM 的原始基本型（硬间隔）**：

$$
\min_{\mathbf{w}, b} \; \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2 \qquad \text{s.t. } y_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1,\quad i = 1, 2, \dots, m
$$

## 三、6.2 对偶问题与手算四步规范

原始基本型是一个带不等式约束的凸二次规划问题．为了方便求解并自然引入核函数，通过**拉格朗日乘子法**将其转化为对偶问题．

### 1. 拉格朗日推导与 KKT 条件

对每条不等式约束引入拉格朗日乘子 $\alpha_i \ge 0$，构造拉格朗日函数：

$$
L(\mathbf{w}, b, \boldsymbol{\alpha}) = \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2 - \sum_{i=1}^m \alpha_i \big[y_i(\mathbf{w}^T\mathbf{x}_i + b) - 1\big]
$$

令 $L$ 对 $\mathbf{w}$ 和 $b$ 的偏导数为零，得到两个核心关系式：

$$
\mathbf{w} = \sum_{i=1}^m \alpha_i y_i \mathbf{x}_i, \qquad \sum_{i=1}^m \alpha_i y_i = 0
$$

将上式代回 $L(\mathbf{w}, b, \boldsymbol{\alpha})$ 消去 $\mathbf{w}$ 和 $b$，即得 **SVM 标准对偶问题**：

$$
\max_{\boldsymbol{\alpha}} \; \sum_{i=1}^m \alpha_i - \frac{1}{2}\sum_{i=1}^m\sum_{j=1}^m \alpha_i \alpha_j y_i y_j \mathbf{x}_i^T \mathbf{x}_j \qquad \text{s.t. } \sum_{i=1}^m \alpha_i y_i = 0,\quad \alpha_i \ge 0
$$

上述优化过程必须满足 **KKT 条件**：

$$
\begin{cases} \alpha_i \ge 0 \\ y_i f(\mathbf{x}_i) - 1 \ge 0 \\ \alpha_i \big(y_i f(\mathbf{x}_i) - 1\big) = 0 \quad (\text{互补松弛条件}) \end{cases}
$$

!!! tip "互补松弛条件的「单向性」"
    由 $\alpha_i(y_i f(\mathbf{x}_i) - 1) = 0$ 可知：**若 $\alpha_i > 0$，则必有 $y_i f(\mathbf{x}_i) = 1$**（该样本一定落在最大间隔边界上，是支持向量）；但反过来，**落在边界上的样本未必一定 $\alpha_i > 0$**（可能存在冗余共线点）．

### 2. 对偶问题手算 4 步规范

1. **写标准对偶式与等式约束**：写出 $\max_{\boldsymbol{\alpha}}$ 目标函数与两条约束（$\sum \alpha_i y_i = 0,\; \alpha_i \ge 0$）；手算化简目标函数时，可直接利用 $\mathbf{w} = \sum \alpha_i y_i \mathbf{x}_i$ 写成等价形式 $\sum \alpha_i - \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2$．
2. **消元求 $\boldsymbol{\alpha}^*$**：利用 $\sum \alpha_i y_i = 0$ 消去一个变量，将目标函数化为低维二次函数并求偏导令零（或直接配方）；**若解出的驻点出现某个 $\alpha_i < 0$，说明无约束极值落在可行域外，必须退回边界令该 $\alpha_i = 0$ 重新求解**．
3. **还原 $\mathbf{w}^*$ 与 $b^*$**：
   * $\mathbf{w}^* = \sum_{i=1}^m \alpha_i^* y_i \mathbf{x}_i$；
   * 任选一个满足 $\alpha_s^* > 0$ 的支持向量 $(\mathbf{x}_s, y_s)$，由 $y_s\big((\mathbf{w}^*)^T\mathbf{x}_s + b^*\big) = 1$ 解得：

    $$
    b^* = y_s - (\mathbf{w}^*)^T\mathbf{x}_s
    $$

4. **规范收尾与带符号验算**：
   * **分离超平面**必须写等式：$(\mathbf{w}^*)^T\mathbf{x} + b^* = 0$；
   * **分类决策函数**必须套 $\operatorname{sign}(\cdot)$：$f(\mathbf{x}) = \operatorname{sign}\big((\mathbf{w}^*)^T\mathbf{x} + b^*\big)$；
   * **验算所有样本**：逐一代入验证**带类别符号**的 $y_i\big((\mathbf{w}^*)^T\mathbf{x}_i + b^*\big) \ge 1$．

## 四、6.3 核函数、6.4 软间隔与 6.5 支持向量回归（SVR）

### 1. 6.3 核函数（Kernel Function）

当样本在原始低维空间**线性不可分**（如异或问题）时，可通过映射 $\phi(\mathbf{x})$ 将样本投射到更高维的特征空间，使其在新空间中线性可分．

* **核技巧（Kernel Trick）**：直接计算高维内积 $\phi(\mathbf{x}_i)^T\phi(\mathbf{x}_j)$ 维数极高甚至无穷维，计算极其困难．于是设计**核函数** $\kappa(\mathbf{x}_i, \mathbf{x}_j) = \phi(\mathbf{x}_i)^T\phi(\mathbf{x}_j)$，在**原始低维空间**直接算出高维内积的结果，从而无缝替换对偶问题中的 $\mathbf{x}_i^T\mathbf{x}_j$．
* **常见核函数**：线性核 $\mathbf{x}_i^T\mathbf{x}_j$、多项式核 $(\mathbf{x}_i^T\mathbf{x}_j)^d$、**高斯核（RBF 核）** $\exp\left(-\frac{\Vert{}\mathbf{x}_i - \mathbf{x}_j\Vert{}^2}{2\sigma^2}\right)$（最常用，可将样本映射到无穷维空间）．

### 2. 6.4 软间隔与正则化

现实数据往往存在噪声，强求所有样本严格满足硬间隔极易导致**过拟合**．**软间隔（Soft Margin）**允许少量样本不满足约束，为每个样本引入**松弛变量** $\xi_i \ge 0$ 与**惩罚系数** $C > 0$：

$$
\min_{\mathbf{w}, b, \xi_i} \; \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2 + C\sum_{i=1}^m \xi_i \qquad \text{s.t. } y_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1 - \xi_i,\quad \xi_i \ge 0
$$

* **惩罚系数 $C$ 的偏差-方差权衡**：
  * $C$ 越大：对错分样本惩罚越重，迫使所有样本尽量满足约束（趋近硬间隔，**易过拟合**）；
  * $C$ 越小：允许更多样本闯入间隔带甚至错分，换取更宽的间隔（**防过拟合**，但过小会欠拟合）．
* **对偶形式变化**：目标函数完全不变，仅拉格朗日乘子的约束从 $\alpha_i \ge 0$ 变为 $0 \le \alpha_i \le C$．
* **软间隔支持向量位置速记**：
  * $\alpha_i = 0 \implies \xi_i = 0$，样本在间隔带外且分类正确（非支持向量）；
  * $0 < \alpha_i < C \implies \xi_i = 0$，样本恰好落在**最大间隔边界**上；
  * $\alpha_i = C \implies$ 若 $0 < \xi_i \le 1$ 落在**间隔带内部**，若 $\xi_i > 1$ 则被**误分类**．

### 3. 6.5 支持向量回归（SVR）

传统回归模型只要预测值 $f(\mathbf{x})$ 与真实值 $y$ 不相等就计算损失；而 **SVR** 容忍 $f(\mathbf{x})$ 与 $y$ 之间最多有 $\epsilon$ 的偏差——相当于以 $f(\mathbf{x})$ 为中心画了一条宽度为 **$2\epsilon$ 的间隔带（管道）**：

* **$\epsilon$-不敏感损失函数**：凡是落入管道内（$\vert{}f(\mathbf{x}_i) - y_i\vert{} \le \epsilon$）的样本，**均认为预测正确、不计损失**；只有落在管道外部的样本才计入损失并成为支持向量．
* **优化目标**：$\min_{\mathbf{w}, b} \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2 + C\sum_{i=1}^m \ell_\epsilon\big(f(\mathbf{x}_i) - y_i\big)$．

## 五、避坑红线与高频答疑

!!! warning "第 6 章考场 4 条书写与推导红线"
    1. **对偶问题写 $\max$，约束只写两条**：千万别在 $\sum \alpha_i - \frac{1}{2}\sum\sum \alpha_i\alpha_j y_i y_j \mathbf{x}_i^T \mathbf{x}_j$ 前错写 $\min$；对偶约束只写 $\sum \alpha_i y_i = 0$ 和 $\alpha_i \ge 0$，不要把 KKT 里的 $y_i f(\mathbf{x}_i) \ge 1$ 塞进去．
    2. **原始法消元别先移项反解 $b$**：原始问题消去 $b$ 时，直接用**正类不等式减去负类不等式**最稳，避免移项漏负号．
    3. **区分总间隔 $\gamma$ 与单点距离 $\frac{\gamma}{2}$**：两异类支持向量间的总宽度是 $\gamma = \frac{2}{\Vert{}\mathbf{w}^*\Vert{}}$，单个支持向量到超平面的距离是 $\frac{1}{\Vert{}\mathbf{w}^*\Vert{}}$，答题时务必看清问法．
    4. **收尾三件套不能漏**：分离超平面写 $= 0$、分类函数套 $\operatorname{sign}(\cdot)$、验算样本约束必须算**带符号**的 $y_i(\mathbf{w}^{*T}\mathbf{x}_i + b^*) \ge 1$（不能套绝对值）．

??? question "Q1：手算对偶问题时，双重求和 $\sum_i\sum_j \alpha_i\alpha_j y_i y_j \mathbf{x}_i^T\mathbf{x}_j$ 容易漏交叉项，怎么提速？"
    直接利用 $\mathbf{w} = \sum_{i=1}^m \alpha_i y_i \mathbf{x}_i$ 算成向量表达式，再代入等价形式：

    $$
    D(\boldsymbol{\alpha}) = \sum_{i=1}^m \alpha_i - \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2
    $$

    把 $\Vert{}\mathbf{w}\Vert{}^2 = \mathbf{w}^T\mathbf{w}$ 展开，与教材式 (6.11) 的双重求和在数学上**完全等价**．教材展开成双重求和是为了后续把 $\mathbf{x}_i^T\mathbf{x}_j$ 替换成核函数 $\kappa(\mathbf{x}_i,\mathbf{x}_j)$；而线性可分小样本手算时，直接算 $-\frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2$ 省去了大量两两内积，更快且不易漏交叉项．

??? question "Q2：解对偶问题时，令偏导为 0 算出某个 $\alpha_i < 0$，是我算错了吗？"
    **不是算错了！** 这说明无约束二次函数的极大值点落在了 $\alpha_i \ge 0$ 的可行域之外．根据凸优化边界性质，此时最优解必然落在可行域的边界上，直接令该 $\alpha_i = 0$（意味着该样本不是支持向量），再对剩余变量重新求极值即可．

## 六、精选题例（原始求解 + 对偶求解一题双解）

??? example "典型算例（对标习题 6.1 & 6.2）：3 点线性可分 SVM 原始法与对偶法全流程（点击展开解析）"
    **题目**：给定如下 3 条二维线性可分训练样本：
    - $\mathbf{x}_1 = (3, 3)^T,\; y_1 = +1$
    - $\mathbf{x}_2 = (4, 3)^T,\; y_2 = +1$
    - $\mathbf{x}_3 = (1, 1)^T,\; y_3 = -1$

    分别采用**原始问题**与**对偶问题**求最大间隔分离超平面、分类决策函数、支持向量以及几何间隔．

    ---

    **解法一：原始问题直接求解**

    1. **建立原始优化问题**：设 $\mathbf{w} = (w_1, w_2)^T$，

    $$
    \min_{w_1, w_2, b} \; \frac{1}{2}(w_1^2 + w_2^2) \qquad \text{s.t. } \begin{cases} 3w_1 + 3w_2 + b \ge 1 & (1) \\ 4w_1 + 3w_2 + b \ge 1 & (2) \\ w_1 + w_2 + b \le -1 & (3) \end{cases}
    $$

    2. **消去 $b$ 求最优解**：用 $(1)$ 式减去 $(3)$ 式得 $2w_1 + 2w_2 \ge 2 \implies w_1 + w_2 \ge 1$．由柯西不等式：

    $$
    w_1^2 + w_2^2 \ge \frac{(w_1 + w_2)^2}{2} \ge \frac{1}{2}
    $$

       当且仅当 $w_1 = w_2 = \frac{1}{2}$ 时取等号．代回 $(1)$、$(3)$ 式得 $b \ge -2$ 且 $b \le -2$，故 $b^* = -2$．
    3. **验证剩余约束**：代入 $(2)$ 式得 $4(\frac{1}{2}) + 3(\frac{1}{2}) - 2 = \frac{3}{2} \ge 1$，满足约束．

    ---

    **解法二：对偶问题标准求解**

    1. **写出标准对偶问题与等式约束**：

    $$
    \max_{\boldsymbol{\alpha}} \; D(\boldsymbol{\alpha}) = \sum_{i=1}^3 \alpha_i - \frac{1}{2}\sum_{i=1}^3\sum_{j=1}^3 \alpha_i\alpha_j y_i y_j \mathbf{x}_i^T \mathbf{x}_j \qquad \text{s.t. } \alpha_1 + \alpha_2 - \alpha_3 = 0,\; \alpha_i \ge 0
    $$

    2. **用 $\boldsymbol{\alpha}$ 表示 $\mathbf{w}$ 并化简目标函数**：
       由等式约束得 $\alpha_3 = \alpha_1 + \alpha_2$，代入 $\mathbf{w} = \sum_{i=1}^3 \alpha_i y_i \mathbf{x}_i$：

    $$
    \mathbf{w} = \alpha_1\begin{pmatrix} 3 \\ 3 \end{pmatrix} + \alpha_2\begin{pmatrix} 4 \\ 3 \end{pmatrix} - (\alpha_1 + \alpha_2)\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2\alpha_1 + 3\alpha_2 \\ 2\alpha_1 + 2\alpha_2 \end{pmatrix}
    $$

       代入等价对偶目标函数 $D(\boldsymbol{\alpha}) = \sum \alpha_i - \frac{1}{2}\Vert{}\mathbf{w}\Vert{}^2$：

    $$
    D(\alpha_1, \alpha_2) = 2\alpha_1 + 2\alpha_2 - \frac{1}{2}\big[(2\alpha_1 + 3\alpha_2)^2 + (2\alpha_1 + 2\alpha_2)^2\big] = 2\alpha_1 + 2\alpha_2 - 4\alpha_1^2 - \frac{13}{2}\alpha_2^2 - 10\alpha_1\alpha_2
    $$

    3. **求驻点并处理可行域边界**：
       令偏导数为零：$\frac{\partial D}{\partial \alpha_1} = 2 - 8\alpha_1 - 10\alpha_2 = 0$，$\frac{\partial D}{\partial \alpha_2} = 2 - 10\alpha_1 - 13\alpha_2 = 0$，解得 $\alpha_1 = 1.5,\; \alpha_2 = -1 < 0$（**落在可行域外，退回边界**）．
       令 $\alpha_2 = 0$，此时 $D(\alpha_1, 0) = 2\alpha_1 - 4\alpha_1^2$，求导得 $2 - 8\alpha_1 = 0 \implies \alpha_1^* = \frac{1}{4}$，故 $\alpha_3^* = \alpha_1^* + \alpha_2^* = \frac{1}{4}$．
    4. **还原 $\mathbf{w}^*, b^*$**：

    $$
    \mathbf{w}^* = \frac{1}{4}(+1)\begin{pmatrix} 3 \\ 3 \end{pmatrix} + 0 + \frac{1}{4}(-1)\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} \\ \frac{1}{2} \end{pmatrix}
    $$

       取支持向量 $\mathbf{x}_1 = (3, 3)^T, y_1 = +1$：

    $$
    b^* = 1 - \left(\frac{1}{2} \times 3 + \frac{1}{2} \times 3\right) = -2
    $$

    ---

    **规范结论与验算（两种解法完全一致）**：
    - **最大间隔分离超平面**：$\frac{1}{2}x_1 + \frac{1}{2}x_2 - 2 = 0$（即 $x_1 + x_2 - 4 = 0$）．
    - **分类决策函数**：$f(\mathbf{x}) = \operatorname{sign}\left(\frac{1}{2}x_1 + \frac{1}{2}x_2 - 2\right)$．
    - **带符号间隔验算**：样本 1 得 $+1(\frac{3}{2}+\frac{3}{2}-2) = 1 \ge 1$；样本 2 得 $+1(2+\frac{3}{2}-2) = \frac{3}{2} \ge 1$；样本 3 得 $-1(\frac{1}{2}+\frac{1}{2}-2) = 1 \ge 1$，全部满足．
    - **支持向量与间隔**：支持向量为 $\mathbf{x}_1 = (3, 3)^T$ 与 $\mathbf{x}_3 = (1, 1)^T$；总几何间隔 $\gamma = \frac{2}{\Vert{}\mathbf{w}^*\Vert{}} = 2\sqrt{2}$（单点到超平面距离为 $\sqrt{2}$）．

## 参考资料

- 周志华，《机器学习》，清华大学出版社，第 6 章．
