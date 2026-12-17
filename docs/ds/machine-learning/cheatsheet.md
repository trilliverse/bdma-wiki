# 公式速查与常见错误

!!! info "使用说明"
    本页专为**考前最后 15 分钟速览**设计，浓缩了第 1–8 章所有必背公式、高频手算数值表与考场书写红线．建议搭配 [课程概览](index.md) 和 [计算练习](practice-calculations.md) 使用．

## 一、跨章通用暗号（3 秒防写反）

* **标签体系**：
  * $\{0, 1\}$ 概率体系（对数几率回归、Sigmoid BP 神经网络）：误差用**作差**（$y - \hat{y}$ 或 $\hat{y} - y$）．
  * $\{-1, +1\}$ 符号体系（SVM、AdaBoost）：用**乘积** $y_i f(\mathbf{x}_i)$ 判对错（$>0$ 对，$<0$ 错）．
* **四大迭代算法加减号铁律**：误差写成**「真实 $-$ 预测」配加号**，写成**「预测 $-$ 真实」配减号**．
* **3 秒方向验算口诀**：**猜小了（$y > \hat{y}$）就要拉高输出**——正特征对应权重变大，「减阈值 $\theta$」变小（「加偏置 $b$」变大）；猜大了反之．

## 二、第 1–2 章：基础与评估速查

* **假设空间规模**：$3$ 个属性分别有 $a, b, c$ 种取值 $\implies (a+1)(b+1)(c+1) + 1$．
* **自助法（Bootstrap）**：包外样本（始终未被采到）占比 $\lim_{m\to\infty}(1 - \frac{1}{m})^m = \frac{1}{e} \approx 36.8\%$，入训样本约 $63.2\%$．
* **核心性能度量**：

$$
P = \frac{TP}{TP + FP}, \qquad R = \text{TPR} = \frac{TP}{TP + FN}, \qquad \text{FPR} = \frac{FP}{TN + FP}
$$

$$
F_1 = \frac{2PR}{P + R}, \qquad F_\beta = \frac{(1+\beta^2)PR}{\beta^2 P + R} \quad (\beta > 1 \text{ 重 } R,\; \beta < 1 \text{ 重 } P)
$$

* **AUC 速算**：几何面积法 $\frac{1}{2}\sum (x_{i+1}-x_i)(y_i+y_{i+1})$；排序配对法 $= \frac{\text{正例得分}>\text{反例得分对数} + 0.5\times\text{相等对数}}{m^+ m^-}$．
* **偏差-方差分解**：$E(f; D) = \text{bias}^2(\mathbf{x}) + \text{var}(\mathbf{x}) + \varepsilon^2$．

## 三、优化边界线公式总表（第 3、5、6、8 章）

| 章节模块 | 核心优化目标 | 核心手算与更新公式 | 验算口诀 / 关键口径 |
| :--- | :--- | :--- | :--- |
| **3.2 线性回归** | $\min \Vert\mathbf{y}-\mathbf{X}\hat{\mathbf{w}}\Vert^2$ | 满秩闭式：$\hat{\mathbf{w}}^* = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}$<br>岭回归：$(\mathbf{X}^T\mathbf{X} \mathbf{+} \lambda\mathbf{I})^{-1}\mathbf{X}^T\mathbf{y}$<br>GD（带 $\frac{1}{2}$）：$\hat{\mathbf{w}} \leftarrow \hat{\mathbf{w}} - \eta\mathbf{X}^T(\hat{\mathbf{y}}-\mathbf{y})$ | 增广矩阵补全 $1$ 列；岭回归是**加号**；牛顿法一步等价于正规方程 |
| **3.3 对数几率回归** | $\max l(\boldsymbol{\beta})$ 或 $\min \ell(\boldsymbol{\beta})$ | $p = \frac{1}{1+e^{-z}}$，$\mathbf{z} = \mathbf{X}\boldsymbol{\beta}$<br>梯度上升：$\boldsymbol{\beta} \leftarrow \boldsymbol{\beta} + \eta\mathbf{X}^T(\mathbf{y}-\mathbf{p})$<br>牛顿法：$\boldsymbol{\beta} \leftarrow \boldsymbol{\beta} - \mathbf{H}^{-1}\mathbf{X}^T(\mathbf{p}-\mathbf{y})$，$\mathbf{H}=\mathbf{X}^T\mathbf{W}\mathbf{X}$ | 一律从 $\boldsymbol{\beta}^{(0)}=\mathbf{0}$ 起手试探；$\mathbf{H}(\mathbf{0}) = 0.25\mathbf{X}^T\mathbf{X}$；全列向量写法 |
| **3.4 LDA** | $\max \frac{\mathbf{w}^T\mathbf{S}_b\mathbf{w}}{\mathbf{w}^T\mathbf{S}_w\mathbf{w}}$ | $\mathbf{S}_w = \boldsymbol{\Sigma}_0 + \boldsymbol{\Sigma}_1$，$\boldsymbol{\Sigma}_k = \mathbf{D}_k\mathbf{D}_k^T$<br>$\mathbf{w} = \mathbf{S}_w^{-1}(\boldsymbol{\mu}_0 - \boldsymbol{\mu}_1)$，$y^* = \frac{\mathbf{w}^T\boldsymbol{\mu}_0 + \mathbf{w}^T\boldsymbol{\mu}_1}{2}$ | **不补全 $1$ 列**；$\mathbf{D}_k$ 每行之和为 $0$；$\mathbf{w}$ 缩放取反不影响分类 |
| **3.6 类别不平衡** | 校正多数类偏向 | 再缩放：$\frac{y'}{1-y'} = \frac{y}{1-y} \times \frac{m^-}{m^+} > 1$ 判正例 | 原始几率 $\times$ 反正例比，直接与 $1$ 比大小 |
| **5.3 BP 神经网络** | $\min E = \frac{1}{2}\sum(\hat{y}-y)^2$ | 输出净梯度：$\frac{\partial E}{\partial \beta_j} = (\hat{y}_j-y_j)\hat{y}_j(1-\hat{y}_j) = -g_j$<br>隐层净梯度：$\frac{\partial E}{\partial \alpha_h} = (\sum_j \frac{\partial E}{\partial \beta_j} w_{hj}) b_h(1-b_h) = -e_h$<br>连线梯度 = 终点净梯度 $\times$ 起点输入；减阈值梯度取反 | 净偏导写法全网统一**减号**更新；若题干只写 SSE 未给公式，开头显式声明是否带 $\frac{1}{2}$ |
| **6.1–6.2 SVM** | $\min \frac{1}{2}\Vert\mathbf{w}\Vert^2$ | 原始约束：$y_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1$；总间隔 $\gamma = \frac{2}{\Vert\mathbf{w}\Vert}$<br>对偶：$\max \sum\alpha_i - \frac{1}{2}\Vert\mathbf{w}\Vert^2$（$\mathbf{w}=\sum\alpha_i y_i\mathbf{x}_i$）<br>约束：$\sum\alpha_i y_i = 0,\; \alpha_i \ge 0$；$b^* = y_s - (\mathbf{w}^*)^T\mathbf{x}_s$ | 算出 $\alpha_i < 0$ 退回边界令 $\alpha_i=0$；单点距离为 $\frac{\gamma}{2} = \frac{1}{\Vert\mathbf{w}^*\Vert}$ |
| **6.4–6.5 软间隔 & SVR** | 允许容错 / 管道回归 | 软间隔：$\min \frac{1}{2}\Vert\mathbf{w}\Vert^2 + C\sum\xi_i$，$0 \le \alpha_i \le C$<br>SVR：$\vert f(\mathbf{x}_i)-y_i \vert \le \epsilon$ 管道内不计损失 | $C$ 大趋近硬间隔（易过拟合），$C$ 小宽间隔（防过拟合） |
| **8.2 AdaBoost** | 误差-分歧 $E=\bar{E}-\bar{A}$ | $\epsilon_t = \sum_{h_t\neq y} D_t(x_i)$，$\alpha_t = \frac{1}{2}\ln\frac{1-\epsilon_t}{\epsilon_t}$<br>速算更新：分对 $\frac{D_t}{2(1-\epsilon_t)}$，分错 $\frac{D_t}{2\epsilon_t}$<br>输出：$H(\mathbf{x}) = \operatorname{sign}(\sum \alpha_t h_t(\mathbf{x}))$ | **0.5 / 0.5 守恒律**：每轮更新后分对与分错样本新权重之和各为 $0.5$ |

## 四、概率统计线公式总表（第 4、7 章）

| 章节模块 | 核心手算公式 | 选优 / 判定准则 | 关键口径 |
| :--- | :--- | :--- | :--- |
| **4.2.1 ID3** | $\text{Ent}(D) = -\sum p_k\log_2 p_k$<br>$\text{Gain}(D, a) = \text{Ent}(D) - \sum \frac{\vert D^v \vert}{\vert D \vert}\text{Ent}(D^v)$ | 选 $\text{Gain}$ **最大** | 偏好取值多的属性；指标并列写明「任选其一」 |
| **4.2.2 C4.5** | $\text{IV}(a) = -\sum \frac{\vert D^v \vert}{\vert D \vert}\log_2\frac{\vert D^v \vert}{\vert D \vert}$<br>$\text{Gain\_ratio}(D, a) = \frac{\text{Gain}(D, a)}{\text{IV}(a)}$ | **先筛高于平均增益，再选增益率最大** | 严禁跳过「高于平均」直接比增益率 |
| **4.2.3 CART** | $\text{Gini}(D) = 1 - \sum p_k^2$<br>$\text{Gini\_index}(D, a) = \sum \frac{\vert D^v \vert}{\vert D \vert}\text{Gini}(D^v)$ | 选 $\text{Gini\_index}$ **最小！** | 方向与 ID3/C4.5 相反；多值离散属性可二分 |
| **4.4.1 连续值** | 排序去重取相邻中点 $t = \frac{a^i+a^{i+1}}{2}$，二分求 $\max_t \text{Gain}(D, a, t)$ | 选增益最大切点 $t$ | **后代节点可重复使用**；对单调归一化不敏感 |
| **4.4.2 缺失值** | $\rho = \frac{\sum_{\tilde{D}} w_x}{\sum_D w_x}$，$\text{Gain}(D,a) = \rho\cdot\text{Gain}(\tilde{D},a)$<br>缺失样本新权重：$\tilde{r}_v \cdot w_x$ | 训练全用**权重和**；测试沿多分支连乘后同类权重累加取大 | 权重守恒：分裂后各支权重之和等于分裂前旧权重 |
| **7.3 朴素贝叶斯（离散）** | $\hat{P}(c) = \frac{\vert D_c \vert + 1}{\vert D \vert + N}$，$\hat{P}(x_i \mid c) = \frac{\vert D_{c,x_i} \vert + 1}{\vert D_c \vert + N_i}$ | 比较 $\hat{P}(c)\prod P(x_i\mid c)$ 取最大 | $N$ 为类别数，$N_i$ 为属性**全局**可能取值数 |
| **7.3 朴素贝叶斯（连续）** | $p(x_i \mid c) = \frac{1}{\sqrt{2\pi}\sigma_{c,i}}\exp\left(-\frac{(x_i-\mu_{c,i})^2}{2\sigma_{c,i}^2}\right)$ | 直接与离散概率连乘 | 本例方差除以 **$\vert D_c \vert - 1$**（除非题干指定 MLE）；密度值允许 $>1$ |

## 五、考场高频手算数值速记表

### 1. 二分类纯度高频值（决策树提速神器）

| 正负样本比例 | 信息熵 $\text{Ent}(D)$ | 基尼值 $\text{Gini}(D)$ |
| :---: | :---: | :---: |
| $0 : n$（纯节点） | $0$ | $0$ |
| $1 : 1$ | $1.0000$ | $0.5000$ |
| $1 : 2$ | $0.9183$ | $0.4444$ ($\frac{4}{9}$) |
| $1 : 3$ | $0.8113$ | $0.3750$ ($\frac{3}{8}$) |
| $1 : 4$ | $0.7219$ | $0.3200$ ($\frac{8}{25}$) |
| $2 : 3$ | $0.9710$ | $0.4800$ ($\frac{12}{25}$) |
| $3 : 5$ | $0.9544$ | $0.4688$ ($\frac{15}{32}$) |

### 2. 常用常数与 Sigmoid 对称性

* $\sqrt{2\pi} \approx 2.5066$，$\frac{1}{\sqrt{2\pi}} \approx 0.3989$，$\ln 2 \approx 0.6931$，$\ln 3 \approx 1.0986$，$\ln 5 \approx 1.6094$，$\log_2 3 \approx 1.5850$．
* **Sigmoid 对称性**：$\sigma(0) = 0.5$，$\sigma(-z) = 1 - \sigma(z)$（如 $\sigma(1) \approx 0.7311 \implies \sigma(-1) \approx 0.2689$；$\sigma(2) \approx 0.8808 \implies \sigma(-2) \approx 0.1192$）．

## 六、全书 10 条考场「保命红线」

!!! warning "进考场前最后扫一遍（全是白丢分重灾区）"
    1. **三集隔离**：严禁在测试集上剪枝、调参或选模型；类别极度不平衡时严禁只看精度．
    2. **全列向量 & 补 $1$**：线性回归与对数几率回归永远写 $\mathbf{z}=\mathbf{X}\boldsymbol{\beta}$，预测新样本别漏补 $1$；**LDA 千万别补 $1$**．
    3. **岭回归是加号**：$(\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^T\mathbf{y}$，绝不写减号．
    4. **CART 选最小，C4.5 两步走**：基尼指数越小越好；C4.5 必须先筛出信息增益高于平均值的属性．
    5. **缺失值下层全算权重和**：一旦根节点把缺失样本拆成小数权重，下层绝不能滑回「数人数」．
    6. **BP 反向传播别用计算器矩阵模式**：2～3 个隐层节点切回普通计算模式，用函数键 $f(x), g(x)$ 按分量逐个算．
    7. **SVM 收尾三件套**：对偶写 $\max$、超平面写 $=0$、决策函数套 $\operatorname{sign}(\cdot)$、验算样本必须带类别符号 $y_i(\mathbf{w}^{*T}\mathbf{x}_i+b^*)\ge 1$．
    8. **朴素贝叶斯两口径**：拉普拉斯分母 $+N$（类别数）与 $+N_i$（全局取值数）；连续属性本例方差除以 $n-1$．
    9. **集成学习搭配口诀**：深树方差大配 Bagging，树桩偏差大配 Boosting；稳定基学习器（线性/SVM/贝叶斯/kNN）不能用自助采样，需改用属性/输出/参数扰动．
    10. **防抄漏小数与漏小问**：每步从计算器抄完 4 位小数默念一遍位数（防前导 $0$ 移位）；写完大题逐个核对题干问号．

## 参考资料

- 周志华，《机器学习》，清华大学出版社，第 1–8 章．
