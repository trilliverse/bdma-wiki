# 模拟试题

**大数据管理导论** · 闭卷 · 120 分钟 · 100 分

[2023 A](#set-1)　·　[2023 B](#set-2)　·　[课程概览](index.md)

模拟试题由 BDMA Wiki 团队整理并适当改编和修正．参考解答由编写者撰写，供大家复习参考．

选择题和判断题做完一组后，可在该题型末尾展开「参考答案与简析」．简答题和应用题的「答题思路」附在各题下方．

部分 *简答题* 的思路由于需要查阅教材，暂未整理完毕，欢迎大家直接微信联系我，或在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 中留言，或按 [贡献指南](../../about/contribution.md) 参照页尾的 [在 GitHub 上编辑此页](https://github.com/trilliverse/bdma-wiki/edit/main/docs/bigdata/bigdata-intro/exam.md) 补充答案．

??? note exam-index "按知识点复习"
    | 知识点 | 2023 A | 2023 B |
    | --- | --- | --- |
    | 大数据特征 | [选择 1](#set-1-choice-1) | [选择 1](#set-2-choice-1) |
    | 统计与科研 | [判断 2](#set-1-judge-2) · [判断 3](#set-1-judge-3) | [判断 1](#set-2-judge-1) · [判断 2](#set-2-judge-2) · [判断 3](#set-2-judge-3) |
    | 数据类型 | [判断 1](#set-1-judge-1) · [简答 1](#set-1-short-1) | [判断 8](#set-2-judge-8) |
    | 数据采集 | [判断 4](#set-1-judge-4) · [判断 5](#set-1-judge-5) | [判断 4](#set-2-judge-4) |
    | 处理流程 | [应用 1](#set-1-case-1) | [简答 1](#set-2-short-1) |
    | 数据变换 | [简答 2](#set-1-short-2) | [选择 2](#set-2-choice-2) |
    | 缺失值处理 | [判断 6](#set-1-judge-6) | [判断 5](#set-2-judge-5) · [简答 2](#set-2-short-2) |
    | 数据集成 | [选择 2](#set-1-choice-2) · [判断 7](#set-1-judge-7) | [选择 3](#set-2-choice-3) · [选择 4](#set-2-choice-4) · [判断 6](#set-2-judge-6) |
    | 关系数据库 | [简答 3](#set-1-short-3) | [选择 5](#set-2-choice-5) · [判断 7](#set-2-judge-7) |
    | SQL 与数据仓库 | [选择 3](#set-1-choice-3) · [选择 4](#set-1-choice-4) · [判断 8](#set-1-judge-8) | — |
    | NoSQL | — | [简答 3](#set-2-short-3) |
    | 属性与统计 | [选择 7](#set-1-choice-7) · [判断 9](#set-1-judge-9) | — |
    | 分类与聚类 | [选择 5](#set-1-choice-5) · [应用 2](#set-1-case-2) | [选择 6](#set-2-choice-6) · [判断 9](#set-2-judge-9) · [应用 1](#set-2-case-1) |
    | 网络分析 | [选择 6](#set-1-choice-6) | [选择 7](#set-2-choice-7) · [选择 9](#set-2-choice-9) |
    | 文本分析 | [判断 10](#set-1-judge-10) | [简答 4](#set-2-short-4) · [应用 2](#set-2-case-2) |
    | 数据可视化 | [选择 8](#set-1-choice-8) · [选择 9](#set-1-choice-9) · [简答 4](#set-1-short-4) | [选择 8](#set-2-choice-8) |
    | 数据安全 | [选择 10](#set-1-choice-10) · [简答 5](#set-1-short-5) | [选择 10](#set-2-choice-10) · [判断 10](#set-2-judge-10) · [简答 5](#set-2-short-5) |

## 2023 A { #set-1 }

### 选择题 { #set-1-choice }

10 题，每题 2 分，共 20 分．

**1．**{ #set-1-choice-1 .exam-question }大数据具有「4V」特征，其中不包括（　　）．

<div class="exam-options" markdown="1">

- A．Volume
- B．Variety
- C．Velocity
- D．View

</div>

**2．**{ #set-1-choice-2 .exam-question }从数据管理的角度而言，传统数据集成分为四类，分别是模式匹配、数据映射、语言翻译和（　　）．

<div class="exam-options" markdown="1">

- A．真值发现
- B．真值表
- C．真值计算
- D．真值利用

</div>

**3．**{ #set-1-choice-3 .exam-question }按用途划分，结构化查询语言（SQL）通常包含（　　）．

<div class="exam-options" markdown="1">

- A．数据定义语言（DDL）
- B．数据操作语言（DML）
- C．数据控制语言（DCL）
- D．以上都是

</div>

**4．**{ #set-1-choice-4 .exam-question }（　　）系统的出现，一改传统的结构化大数据分析（OLAP）只能在关系数据仓库中运行的局面，从而可以基于一种类似 SQL 的语言，对 HDFS 中存储的结构化数据进行 ROLAP 方式的数据分析．

<div class="exam-options" markdown="1">

- A．Hadoop
- B．Hive
- C．Impala
- D．Spark SQL

</div>

**5．**{ #set-1-choice-5 .exam-question }在决策树算法中，直接以信息增益作为特征选择准则的算法是（　　）．

<div class="exam-options" markdown="1">

- A．ID3
- B．C4.5
- C．CART
- D．随机森林

</div>

**6．**{ #set-1-choice-6 .exam-question }在社区发现算法中，（　　）是基于介数中心性的算法．

<div class="exam-options" markdown="1">

- A．Girvan–Newman 算法
- B．标签传播算法
- C．Louvain 算法
- D．以上都不是

</div>

**7．**{ #set-1-choice-7 .exam-question }属性可以分为类别型、序数型和数值型，其中（　　）属性的取值可以比较大小，但取值之间的差距没有明确的数值意义．

<div class="exam-options" markdown="1">

- A．类别型
- B．序数型
- C．数值型
- D．以上都不是

</div>

**8．**{ #set-1-choice-8 .exam-question }高维数据可视化技术包括了许多方法，如降维投影图、子空间分析、散点图矩阵、平行坐标等，其中（　　）可以帮助分析二元数据关系并展现各维度细节，但可扩展性较差．

<div class="exam-options" markdown="1">

- A．降维投影图
- B．子空间分析
- C．散点图矩阵
- D．平行坐标

</div>

**9．**{ #set-1-choice-9 .exam-question }以下哪种文本可视化工具以在线生成词云而闻名？

<div class="exam-options" markdown="1">

- A．Tableau
- B．Wordle
- C．Gephi
- D．D3

</div>

**10．**{ #set-1-choice-10 .exam-question }在数据安全标准体系中，规定通用概念、角色、模型和框架的标准属于（　　）．

<div class="exam-options" markdown="1">

- A．基础标准类
- B．平台和技术类
- C．服务安全类
- D．应用安全类

</div>

??? note exam-key "参考答案与简析"
    [第 1 题](#set-1-choice-1)　**D**　Volume 指数据量，Variety 指多样性，Velocity 指速度．第四个 V 在不同材料中有不同说法，常见的有 Value 或 Veracity，均不影响本题排除 View．

    [第 2 题](#set-1-choice-2)　**A**　同一家店在两个平台上标注的营业时间不同，判断哪个更可信，属于真值发现．本题的四项划分可与 [2023 B 选择题第 4 题](#set-2-choice-4)对照．

    [第 3 题](#set-1-choice-3)　**D**　按题中分类，建表用 DDL，更新记录用 DML，授予权限用 DCL．

    [第 4 题](#set-1-choice-4)　**B**　[Hive](https://www.vldb.org/pvldb/vol2/vldb09-938.pdf) 是建立在 Hadoop 之上的数据仓库工具，提供了类似 SQL 的查询语言 HiveQL，使用户能够直接对存储在 HDFS 中的结构化数据进行查询和分析．

    [第 5 题](#set-1-choice-5)　**A**　ID3 选择信息增益最大的特征进行划分，即选择使类别信息熵下降最多的特征．[C4.5 使用信息增益率](https://www1.se.cuhk.edu.hk/~seem4630/lecture/cl-decision-tree-2026autumn.pdf#page=34)，CART 分类树通常使用基尼指数．

    [第 6 题](#set-1-choice-6)　**A**　[Girvan–Newman 算法](https://networkx.org/documentation/networkx-3.4/reference/algorithms/generated/networkx.algorithms.community.centrality.girvan_newman.html)反复移除边介数高的边，每轮重新计算边介数，逐步分开社区．

    [第 7 题](#set-1-choice-7)　**B**　「一般、满意、非常满意」有先后顺序，但两段间距未必相等．把它们编码为 1、2、3，也不能据此解释等级之间的差值．

    [第 8 题](#set-1-choice-8)　**C**　散点图矩阵为每对变量画散点图．从 5 个变量增至 10 个变量，不重复的变量对就从 10 对增至 45 对．

    [第 9 题](#set-1-choice-9)　**B**　这里的 Wordle 指词云工具，用字号等视觉属性突出高频词．

    [第 10 题](#set-1-choice-10)　**A**　术语、角色和通用模型给其他标准提供共同的定义，属于题干所说的基础标准．

### 判断题 { #set-1-judge }

10 题，每题 1 分，共 10 分．请判断各项表述是否正确．

**1．**{ #set-1-judge-1 .exam-question }数据是所有能输入到计算机并被计算机程序处理的符号的总称．

**2．**{ #set-1-judge-2 .exam-question }基于逻辑推理得到的关联关系与基于归纳的因果关系同样具有价值．

**3．**{ #set-1-judge-3 .exam-question }继实验、理论和计算之后，数据密集型探索成为科学发现的「第四种范式」．

**4．**{ #set-1-judge-4 .exam-question }大数据的来源之一是人类的记录．

**5．**{ #set-1-judge-5 .exam-question }根据数据采集方式的不同，数据采集可以分为基于拉的方法和基于推的方法．

**6．**{ #set-1-judge-6 .exam-question }缺失值填充的方法有很多，其中最简单的方法是统一填充．

**7．**{ #set-1-judge-7 .exam-question }从数据管理的角度而言，传统数据集成技术包括模式识别．

**8．**{ #set-1-judge-8 .exam-question }SQL 语言是高级的过程化编程语言，允许用户在高层数据结构上工作．

**9．**{ #set-1-judge-9 .exam-question }相较中位数，均值具有更好的抗扰性．

**10．**{ #set-1-judge-10 .exam-question }词袋模型（Bag-of-Words Model）是一种常用的文本表示方法．在词袋模型中，文本被看作是一个无结构的集合，忽略了单词之间的顺序和语法结构．

??? note exam-key "参考答案与简析"
    [第 1 题](#set-1-judge-1)　**对（限题设语境）**　按计算机处理数据的常见定义，数字、文本、图像等都可以编码成供程序处理的符号．

    [第 2 题](#set-1-judge-2)　**错**　基于归纳得到的关联关系与基于逻辑推理得到的因果关系同样具有价值．题干将「归纳」与「逻辑推理」的对应关系颠倒了．

    [第 3 题](#set-1-judge-3)　**对**　[《第四范式》](https://www.microsoft.com/en-us/research/publication/fourth-paradigm-data-intensive-scientific-discovery/)讨论了以数据密集型探索推动科学发现的研究方式．

    [第 4 题](#set-1-judge-4)　**对**　病历、调查问卷和交易流水都可以来自人的记录活动．

    [第 5 题](#set-1-judge-5)　**对**　采集端定时请求最新读数属于拉取，传感器有新读数就主动上报属于推送．

    [第 6 题](#set-1-judge-6)　**待讨论**　例如把缺失的城市名统一填为「未知」，就不需要先计算众数．这种做法操作简单，但题干没有说明按什么标准比较各种方法，暂难判定「最简单」是否成立．欢迎在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 补充依据．

    [第 7 题](#set-1-judge-7)　**错（按本套题的分类）**　[选择题第 2 题](#set-1-choice-2)中的模式匹配用于找出不同数据源中含义对应的字段．模式识别通常指从数据中识别类别或规律．

    [第 8 题](#set-1-judge-8)　**错**　常用的 SQL 查询具有声明式特征．例如指定筛选条件即可，具体先扫描哪张表通常由数据库决定．

    [第 9 题](#set-1-judge-9)　**错**　把 1、2、3 中的 3 改成 300，均值从 2 变成 101，中位数仍是 2．

    [第 10 题](#set-1-judge-10)　**对**　按单字切分，「猫追狗」和「狗追猫」的词频完全相同．只看词频，无法分辨谁追谁．

### 简答题 { #set-1-short }

5 题，每题 7 分，共 35 分．

**1．**{ #set-1-short-1 .exam-question }按照数据是否具有强的结构模式，可将数据划分为哪几种类型？请举例说明．

??? note exam-answer "答题思路"
    - **结构化数据**具有预先约定的字段与类型，例如含学号、姓名和年级的学生表．
    - **半结构化数据**用键或标签表示组织关系，不同记录可以有不同字段，例如用 JavaScript 对象表示法（JSON）记录的订单，其中收货地址可以选填．
    - **非结构化数据**的主要内容难以直接放入固定字段，例如一段课堂录音．文件名和录制时间仍可作为结构化元数据保存．

**2．**{ #set-1-short-2 .exam-question }数据变换可以分为哪几类？请举例说明．

??? note exam-answer "答题思路（待补充）"
    我暂时还没来得及查阅《大数据导论》（第 2 版）．建议按教材中的分类整理数据变换的方法，并分别举例．

    欢迎[直接联系我](https://github.com/trilliverse)，在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 留言，或按[贡献指南](../../about/contribution.md)补充答案．

**3．**{ #set-1-short-3 .exam-question }请举例说明关系数据模型的三类完整性规则．

??? note exam-answer "答题思路"
    以学生表、课程表和选课表为例，可分别说明三类[完整性约束](https://www.postgresql.org/docs/current/ddl-constraints.html)．

    - **实体完整性**　学生表以学号为主键，学号不能为空，也不能重复．
    - **参照完整性**　选课表中的学号设为非空外键，必须能在学生表中找到．
    - **用户定义完整性**　规定百分制成绩只能在 0 到 100 之间，录入 105 时应拒绝写入．

**4．**{ #set-1-short-4 .exam-question }请描述数据可视化的流程．

??? note exam-answer "答题思路（待补充）"
    我暂时还没来得及查阅《大数据导论》（第 2 版）．建议对照教材，逐步说明数据可视化的流程．

    欢迎[直接联系我](https://github.com/trilliverse)，在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 留言，或按[贡献指南](../../about/contribution.md)补充答案．

**5．**{ #set-1-short-5 .exam-question }什么是数据脱敏？请举一个数据脱敏的实例说明．

??? note exam-answer "答题思路"
    数据脱敏是在保留必要用途的前提下，遮盖或替换数据中的敏感内容，减少直接暴露的信息．

    例如客服核对手机号尾号时，把示例号码 `13800001234` 显示为 `138****1234`．界面仍可核对末四位，但只遮盖部分数字不能保证记录无法关联到个人．

### 应用题 { #set-1-case }

2 题，共 35 分．

**1．**{ #set-1-case-1 .exam-question }某市计划监测并预测空气污染状况．请回答以下六问．（19 分）

1. 需要哪些数据？

2. 这些数据来源于何处？

3. 这些数据应当以何种方式采集？

4. 这些数据应当经过何种预处理？

5. 如何集成这些数据以支持空气污染检测和预测的任务？

6. 可以开展哪些数据分析工作来进行预测？

??? note exam-answer "答题思路"
    1. **数据**　以监测站下一小时的细颗粒物（PM2.5）浓度为预测目标，收集历史浓度、温度、风速、风向和交通流量．
    2. **来源**　分别从空气监测站、气象站和交通监测设备获取数据，同时记录站点坐标．
    3. **采集**　通过接口定时拉取气象数据，接收传感器上报的读数，保留采样时间和接收时间．
    4. **预处理**　统一单位和时区，去重并标记缺测．核查异常峰值，避免误删真实污染事件．
    5. **集成**　给监测站匹配附近的气象站和道路，按小时汇总，以站点和小时为键合并．预测时只使用当时已收到的数据．
    6. **分析**　用浓度变化曲线识别污染时段．预测时先以当前浓度作为下一小时的估计，再训练回归模型，按时间划分训练集和测试集，用平均绝对误差比较两种方案．

**2．**{ #set-1-case-2 .exam-question }随机森林能缓解单棵决策树的什么问题？请描述算法步骤，并举例说明其应用．（16 分）

??? note exam-answer "答题思路"
    单棵深决策树容易受训练样本变化影响．[随机森林](https://scikit-learn.org/stable/modules/ensemble.html#forest)让多棵有差异的树共同预测，通常可以降低方差．

    1. 对训练集做多次有放回抽样，每次抽出的样本训练一棵树．
    2. 在各树的每个分裂节点随机抽取部分特征，从中选择划分方式．
    3. 分类时可以汇总各树的投票，回归时通常取各树预测值的平均数．

    例如预测用户下月是否流失时，可用近期登录次数和消费频率等特征训练森林，再用后续月份的数据与单棵树比较．

## 2023 B { #set-2 }

### 选择题 { #set-2-choice }

10 题，每题 2 分，共 20 分．

**1．**{ #set-2-choice-1 .exam-question }大数据计算的特点为（　　）．

<div class="exam-options" markdown="1">

- A．近似性（Inexact）
- B．增量性（Incremental）
- C．归纳性（Inductive）
- D．以上都是

</div>

**2．**{ #set-2-choice-2 .exam-question }数据离散化的方法不包括（　　）．

<div class="exam-options" markdown="1">

- A．等距
- B．等频
- C．优化
- D．归一化

</div>

**3．**{ #set-2-choice-3 .exam-question }传统数据集成的方法不包括（　　）．

<div class="exam-options" markdown="1">

- A．联邦数据库
- B．数据湖
- C．数据仓库
- D．Mediator

</div>

**4．**{ #set-2-choice-4 .exam-question }从数据管理的角度而言，传统数据集成分为四类，分别是（　　）、数据映射、语言翻译和真值发现．

<div class="exam-options" markdown="1">

- A．模式识别
- B．模式匹配
- C．模式规范
- D．模式运用

</div>

**5．**{ #set-2-choice-5 .exam-question }在关系型数据库中，（　　）的四项特性通常会被称为 ACID 特性．

<div class="exam-options" markdown="1">

- A．事务
- B．操作
- C．过程
- D．程序

</div>

**6．**{ #set-2-choice-6 .exam-question }在分类任务中，用于评估训练完成的模型在未见数据上最终分类性能的数据集是（　　）．

<div class="exam-options" markdown="1">

- A．训练集
- B．测试集
- C．验证集
- D．学习集

</div>

**7．**{ #set-2-choice-7 .exam-question }（　　）通过考察一个节点在其他节点对之间的最短路径中的出现情况，衡量该节点在网络中的重要性．

<div class="exam-options" markdown="1">

- A．度中心性
- B．特征向量中心性
- C．PageRank 中心性
- D．介数中心性

</div>

**8．**{ #set-2-choice-8 .exam-question }以下哪种类型的数据也被称为图数据？

<div class="exam-options" markdown="1">

- A．表格数据
- B．网络数据
- C．场数据
- D．几何数据

</div>

**9．**{ #set-2-choice-9 .exam-question }可视化工具中，（　　）是一款开源的复杂网络分析软件．

<div class="exam-options" markdown="1">

- A．Tableau
- B．Wordle
- C．Gephi
- D．D3

</div>

**10．**{ #set-2-choice-10 .exam-question }政府及公共大数据在哪些环节可能出现数据安全问题？

<div class="exam-options" markdown="1">

- A．数据采集
- B．数据传输
- C．数据挖掘
- D．以上都是

</div>

??? note exam-key "参考答案与简析"
    [第 1 题](#set-2-choice-1)　**D**　按大数据计算的[「3I」概括](https://mashuai-ms.github.io/pubs/cccf2018.pdf#page=2)，可用近似结果降低计算开销，随新增数据更新结果，再从已有观测归纳规律．

    [第 2 题](#set-2-choice-2)　**D**　离散化把连续取值分组．归一化可以把身高缩放到 0 和 1 之间，结果仍可连续取值．

    [第 3 题](#set-2-choice-3)　**B（按题中分类）**　联邦数据库和中介器（Mediator）可以协调多个数据源的查询，数据仓库集中存放整合后的数据．数据湖通常归入较新的存储与分析架构．

    [第 4 题](#set-2-choice-4)　**B**　例如两个系统分别用「学号」和 `student_id` 表示同一属性，识别这种对应关系就是模式匹配．

    [第 5 题](#set-2-choice-5)　**A**　事务的四项特性为原子性、一致性、隔离性和持久性．例如转账时，扣款和入账作为一个整体成功或回滚，体现了原子性．

    [第 6 题](#set-2-choice-6)　**B**　训练集用于拟合模型，验证集用于调整超参数和选择模型．模型确定后，再用未参与训练和调参的[测试集](https://scikit-learn.org/stable/modules/cross_validation.html)评估其分类性能．

    [第 7 题](#set-2-choice-7)　**D**　[介数中心性](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.centrality.betweenness_centrality.html)衡量节点在网络中的中介作用．例如，甲和乙之间有 3 条最短路径，其中 2 条经过丙．计算丙的介数中心性时，甲、乙这一对节点在归一化前贡献三分之二．

    [第 8 题](#set-2-choice-8)　**B**　网络数据用节点表示对象，用边表示对象之间的联系，例如用户和关注关系．

    [第 9 题](#set-2-choice-9)　**C**　[Gephi](https://gephi.org/desktop/) 可导入节点和边，计算网络指标并绘制网络图．

    [第 10 题](#set-2-choice-10)　**D**　采集时可能收集过多信息，传输时可能泄露内容，挖掘时也可能推断出敏感属性．

### 判断题 { #set-2-judge }

10 题，每题 1 分，共 10 分．请判断各项表述是否正确．

**1．**{ #set-2-judge-1 .exam-question }统计学所关心的就是如何从总体所获得的数据中，运用统计方法和概率基本原理，得到有关总体特征的结论．

**2．**{ #set-2-judge-2 .exam-question }重视关联关系意味着因果关系不具有重要性．

**3．**{ #set-2-judge-3 .exam-question }数据科学实际上可以理解为基于传统的数学、统计学理论与方法，运用计算机技术进行大规模数据计算、分析和应用的一门学科．

**4．**{ #set-2-judge-4 .exam-question }大数据的来源之一是对现实世界的测量．

**5．**{ #set-2-judge-5 .exam-question }缺失值填充的方法有很多，其中最简单的方法是删除．

**6．**{ #set-2-judge-6 .exam-question }从数据管理的角度而言，传统数据集成技术包括数据映射．

**7．**{ #set-2-judge-7 .exam-question }关系数据模型中只有实体是由关系这种结构来表示的．

**8．**{ #set-2-judge-8 .exam-question }多模态数据是指包含多种不同类型信息的数据，这些信息可以来自于不同的数据源，比如文本、图像、音频等．

**9．**{ #set-2-judge-9 .exam-question }人工神经元将所有输入相加，减去触发阈值，再通过激活函数进行线性变换，得到输出．

**10．**{ #set-2-judge-10 .exam-question }消息摘要算法是一种将任意长度的输入消息映射为任意长度输出串的单向函数．

??? note exam-key "参考答案与简析"
    [第 1 题](#set-2-judge-1)　**对**　利用样本数据推断总体特征是统计学的核心任务之一．例如，从全校学生中随机抽取部分学生，用他们的平均阅读时长估计全校学生的平均阅读时长．

    [第 2 题](#set-2-judge-2)　**错**　关联有助于预测，但要评估采取某项措施能否改变结果，仍需考察因果关系．

    [第 3 题](#set-2-judge-3)　**对（作为概述）**　例如用统计模型分析交易数据，再用程序批量计算预测结果．数据科学也可以研究小规模数据．

    [第 4 题](#set-2-judge-4)　**对**　气象站记录气温、地磁传感器记录车辆通过情况，都是对现实世界的测量．

    [第 5 题](#set-2-judge-5)　**错（待讨论）**　删除含缺失值的记录和为缺失位置补上一个值，都能处理缺失数据，但只有后者属于填充．如果题干想比较的是各种处理方法，还需说明「最简单」的判断标准．欢迎在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 补充依据．

    [第 6 题](#set-2-judge-6)　**对**　例如把来源表中的摄氏温度转换为目标表要求的华氏温度，转换规则就是数据映射的一部分．

    [第 7 题](#set-2-judge-7)　**错**　学生和课程可以各用一张表表示，二者之间的选课联系也可以用一张表表示．

    [第 8 题](#set-2-judge-8)　**对**　一条短视频可以同时包含画面、语音和字幕．多种模态也可以来自同一个文件．

    [第 9 题](#set-2-judge-9)　**错**　常见人工神经元先对输入加权求和并加上偏置，再应用激活函数．例如修正线性单元（ReLU）将负值置零、正值原样输出，整体上是非线性函数．

    [第 10 题](#set-2-judge-10)　**错**　常见的[哈希函数](https://csrc.nist.gov/projects/hash-functions)把不同长度的输入映射为固定长度的摘要．例如 SHA-256 的输出长度为 256 位．

### 简答题 { #set-2-short }

5 题，每题 7 分，共 35 分．

**1．**{ #set-2-short-1 .exam-question }数据处理的一般过程包括哪些内容？请举例说明．

??? note exam-answer "答题思路（待补充）"
    我暂时还没来得及查阅《大数据导论》（第 2 版）．建议按教材中的步骤，用一个例子串起数据处理的全过程．

    欢迎[直接联系我](https://github.com/trilliverse)，在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 留言，或按[贡献指南](../../about/contribution.md)补充答案．

**2．**{ #set-2-short-2 .exam-question }缺失值填充主要有哪些方法？请举例说明．

??? note exam-answer "答题思路（待补充）"
    我暂时还没来得及查阅《大数据导论》（第 2 版）．建议对照教材，列出常用的缺失值填充方法并分别举例．

    欢迎[直接联系我](https://github.com/trilliverse)，在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 留言，或按[贡献指南](../../about/contribution.md)补充答案．

**3．**{ #set-2-short-3 .exam-question }比较几类非关系型数据库（NoSQL）的数据模型、优缺点和典型应用场景，每类至少列举一种产品．

??? note exam-answer "答题思路"
    可按[四类常见数据模型](https://docs.aws.amazon.com/whitepapers/latest/choosing-an-aws-nosql-database/conclusion.html)比较．每类都用一个查询说明优势和局限．

    - **键值型（Redis）**　按用户编号取出购物车很方便，但跨用户统计某件商品的出现次数需要另建索引或汇总．
    - **文档型（MongoDB）**　用文档保存不同品类商品的可变属性，新增字段方便，但多处嵌入同一信息会增加更新成本．
    - **宽列型（Cassandra）**　按设备和时间组织读数，适合持续写入和按设备查询，临时改按其他维度查询可能需要另建表．
    - **图型（Neo4j）**　用节点和边保存用户及关注关系，适合查询共同好友，大范围多跳遍历的开销可能很高．

**4．**{ #set-2-short-4 .exam-question }2017 年 5 月 27 日，柯洁以 0∶3 负于 AlphaGo，引发微博热议．请举例说明可以围绕这次讨论开展哪些数据分析工作．

??? note exam-answer "答题思路"
    先确定[比赛时间](https://qipai.people.com.cn/n1/2017/0527/c22160-29305025.html)，用同样长的赛前、赛中和赛后时间窗比较讨论，区分原创和转发．

    - **热度**　按小时统计发帖量和独立发帖人数，观察两条曲线是否同时出现峰值．
    - **主题与情绪**　比较讨论棋局、棋手和人工智能的帖子占比，抽样检查反讽等容易误判的表达．
    - **传播**　用转发关系构图，分析讨论从哪些账号扩散．结论应限定在采集到的微博样本内．

**5．**{ #set-2-short-5 .exam-question }请描述数据生命周期安全实施方案的框架图．

??? note exam-answer "答题思路（待补充）"
    我暂时还没来得及查阅《大数据导论》（第 2 版）．建议对照教材中的框架图，说明数据生命周期各阶段的安全措施．

    欢迎[直接联系我](https://github.com/trilliverse)，在 [GitHub Issues](https://github.com/trilliverse/bdma-wiki/issues) 留言，或按[贡献指南](../../about/contribution.md)补充答案．

### 应用题 { #set-2-case }

2 题，共 35 分．

**1．**{ #set-2-case-1 .exam-question }请描述 K 均值聚类（K-means）的算法步骤，并举例说明如何应用这种无监督学习方法．（18 分）

??? note exam-answer "答题思路"
    [K-means 聚类](https://scikit-learn.org/stable/modules/clustering.html#k-means)的目标是让同一簇内的样本尽量靠近本簇中心．

    1. 选定簇数 K，初始化 K 个中心．
    2. 按欧氏距离把每个样本分配给最近的中心．
    3. 用每簇样本的均值更新中心，重复分配与更新，直到分组稳定或达到迭代上限．

    例如四位顾客每月到店 1、2、8、9 次．取两个初始中心 1 和 8，第一次分组后，第一组为 1、2 次，第二组为 8、9 次，新中心为 1.5 和 8.5．再分配时分组不变，可以分别描述为低频和高频顾客．

**2．**{ #set-2-case-2 .exam-question }请说明词频－逆文档频率（TF-IDF）的原理、计算步骤和主要应用．（17 分）

??? note exam-answer "答题思路"
    一个词在当前文档中出现得越多，且在整个文档集合中出现得越少，通常越能区分这篇文档．可用[词频与逆文档频率的乘积](https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html)衡量这种作用．

    1. 分词并统计词频（TF）．这里取某词在当前文档中的出现次数．
    2. 统计包含该词的文档数，重复出现只计一篇．将总文档数除以该数再取对数，得到未平滑的逆文档频率（IDF）．
    3. 将两者相乘，为每篇文档生成词权重向量，可用于关键词提取、检索和文档相似度计算．

    例如 100 篇文档中有 10 篇提到「聚类」，该词在当前文档出现 3 次．取以 10 为底的对数，IDF 为 1，权重为 3．若某词在所有文档都出现，按这个定义权重为 0．

[回到 2023 A](#set-1)　·　[回到 2023 B](#set-2)　·　[课程概览](index.md)
