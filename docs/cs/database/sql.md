# 关系数据库标准语言 SQL

结构化查询语言（SQL）把数据定义、查询、操纵和控制放在同一套语法中．既可以在终端直接执行，也可以嵌入程序使用．查询通常面向集合，只需描述需要什么结果，具体的存取路径由数据库管理系统（DBMS）选择．

| 功能 | 常用动词 |
| --- | --- |
| 数据定义 | `CREATE`、`ALTER`、`DROP` |
| 数据查询 | `SELECT` |
| 数据操纵 | `INSERT`、`UPDATE`、`DELETE` |
| 数据控制 | [`GRANT`、`REVOKE`](security.md#grant) |

对应[三级模式](introduction.md#schemas)，视图和用户可直接访问的部分基本表体现外模式，基本表的全局逻辑定义体现模式，存储文件与索引组织体现内模式．

## 定义基本表 { #tables }

学生表用学号作主码，课程表用课程号作主码．约定每名学生对每门课最多有一条选课记录，所以选课表用 `(Sno, Cno)` 作主码．先建被参照的表，再建选课表．

```sql
CREATE TABLE Student (
    Sno    CHAR(2) PRIMARY KEY,
    Sname  VARCHAR(20) NOT NULL,
    Smajor VARCHAR(40) NOT NULL
);

CREATE TABLE Course (
    Cno   CHAR(2) PRIMARY KEY,
    Cname VARCHAR(40) NOT NULL,
    Cpno  CHAR(2) REFERENCES Course(Cno)
);

CREATE TABLE SC (
    Sno      CHAR(2),
    Cno      CHAR(2),
    Semester CHAR(5) NOT NULL,
    Grade    SMALLINT,
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES Student(Sno),
    FOREIGN KEY (Cno) REFERENCES Course(Cno),
    CONSTRAINT grade_range CHECK (Grade BETWEEN 0 AND 100)
);
```

`Cpno` 是先修课程号，参照本表的 `Cno`．这里简化为每门课至多有一门直接先修课．`Grade` 可以暂时为空，录入后必须在规定范围内．这几处约束的检查过程见[数据库完整性](integrity.md)．

本章使用以下模拟数据．学期用年份和学期序号拼接，`20192` 表示 2019 年第 2 学期．

```sql
INSERT INTO Student (Sno, Sname, Smajor) VALUES
    ('S1', '林青', '大数据管理与应用'),
    ('S2', '陈默', '信息管理与信息系统'),
    ('S3', '何雨', '大数据管理与应用'),
    ('S4', '周文', '工商管理');

INSERT INTO Course (Cno, Cname, Cpno) VALUES
    ('C1', '程序设计', NULL),
    ('C2', '数据库原理与应用', 'C1');

INSERT INTO SC (Sno, Cno, Semester, Grade) VALUES
    ('S1', 'C1', '20191', 85),
    ('S1', 'C2', '20192', 90),
    ('S2', 'C1', '20191', 76),
    ('S3', 'C2', '20192', NULL);
```

修改表结构用 `ALTER TABLE`．例如添加邮箱列，要求已填写的邮箱互不重复，随后撤销这一要求并删除该列．

```sql
ALTER TABLE Student ADD COLUMN Semail VARCHAR(80);
ALTER TABLE Student ADD CONSTRAINT email_unique UNIQUE (Semail);
ALTER TABLE Student DROP CONSTRAINT email_unique;
ALTER TABLE Student DROP COLUMN Semail;
```

删除整个表用 `DROP TABLE`．存在依赖对象时，`RESTRICT` 表示拒绝删除，`CASCADE` 表示连同依赖对象一起处理．修改列类型、删除约束、分页和视图更新的具体语法因系统而异，本章示例可在 PostgreSQL 中练习．

## 单表查询

### 选列、筛行和排序

查询已出分且成绩不低于 80 分的选课记录，按成绩降序排列，同分时按学号、课程号升序排列．

```sql
SELECT Sno, Cno, Grade
FROM SC
WHERE Grade >= 80
ORDER BY Grade DESC, Sno ASC, Cno ASC;
```

先得到 S1 的 C2（90 分），再得到 S1 的 C1（85 分）．只查 `SELECT Sno FROM SC` 时 S1 会出现两次，若要求学号不重复，要写 `SELECT DISTINCT Sno FROM SC`．这是 SQL 查询和关系代数投影的一个区别．

| 查询要求 | 写法 |
| --- | --- |
| 比较 | `=`、`<>`、`<`、`<=`、`>`、`>=` |
| 范围，含两端 | `Grade BETWEEN 80 AND 90` |
| 属于集合 | `Cno IN ('C1', 'C2')` |
| 模式匹配 | `Sname LIKE '林%'`，`%` 匹配任意长度的串，`_` 匹配单个字符 |
| 匹配字面上的下划线 | `LIKE 'A!_%' ESCAPE '!'` |
| 空值判断 | `Grade IS NULL`、`Grade IS NOT NULL` |
| 组合条件 | `NOT`、`AND`、`OR` 的优先级依次降低，复杂条件可加括号 |

`ORDER BY` 默认升序．部分系统支持在末尾写 `LIMIT 10 OFFSET 20`，表示跳过前 20 行再取至多 10 行．分页时应给出能确定先后次序的排序条件．

### 分组和聚集 { #group }

`COUNT(*)` 统计总行数，`COUNT(Grade)` 统计非空成绩的个数，`COUNT(DISTINCT Sno)` 统计不同的非空学号个数．`SUM`、`AVG`、`MAX`、`MIN` 分别求和、平均值、最大值和最小值，计算时忽略空值．

```sql
SELECT Cno, COUNT(*) AS enrolled, COUNT(Grade) AS graded,
       AVG(Grade) AS mean_grade
FROM SC
GROUP BY Cno
ORDER BY Cno;
```

| Cno | enrolled | graded | mean_grade |
| --- | --- | --- | --- |
| C1 | 2 | 2 | 80.5 |
| C2 | 2 | 1 | 90 |

C2 有两人选，只有一人成绩已录入．计算平均值时分母为 1．若整组成绩都为空，`AVG(Grade)` 也为空，`COUNT(Grade)` 则为 0．

**查询 2019 年第 2 学期选修课程数超过 10 门的学生学号**．先用 `WHERE` 限定学期，再按学号分组，最后用 `HAVING` 筛选组．

```sql
SELECT Sno
FROM SC
WHERE Semester = '20192'
GROUP BY Sno
HAVING COUNT(*) > 10;
```

同一学号组内课程号互不重复，因此可直接统计行数．样例中没有符合条件的学生．若将条件改为 `COUNT(*) >= 1`，结果为 S1、S3．`WHERE` 在分组前筛选元组，不能直接引用本层查询的聚集结果．

## 连接查询 { #joins }

**多表连接**通过连接条件组合多个表的记录．例如，查询选修「程序设计」且成绩不低于 80 分的学生姓名和成绩．

```sql
SELECT s.Sname, e.Grade
FROM Student AS s
JOIN SC AS e ON s.Sno = e.Sno
JOIN Course AS c ON e.Cno = c.Cno
WHERE c.Cname = '程序设计' AND e.Grade >= 80;
```

这里两次连接都用等号，得到林青、85．连接条件也可以用大小比较等非等值条件．`NATURAL JOIN` 会按全部同名列作等值连接并去掉重复的同名列，表结构变化时要留意是否多了同名列．

**自身连接**用不同别名区分同一张表在查询中承担的不同角色．例如，查询每门课程及其直接先修课，并保留没有先修课的课程．

```sql
SELECT c.Cname, p.Cname AS prerequisite
FROM Course AS c
LEFT JOIN Course AS p ON c.Cpno = p.Cno;
```

`c` 代表当前课程，`p` 代表先修课．左外连接保留左表中未匹配的行，右侧补空值，所以「程序设计」仍会出现．右外连接则保留右表的全部行．

## 嵌套查询

`IN` 判断值是否属于子查询结果，普通的标量比较要求子查询至多返回一行一列．`> ANY` 表示大于其中至少一个值，`> ALL` 表示大于其中每一个值．

例如查成绩高于**本门课**平均分的选课记录．内层用外层的 `e.Cno` 限定课程，这叫作相关子查询．

```sql
SELECT e.Sno, e.Cno, e.Grade
FROM SC AS e
WHERE e.Grade > (
    SELECT AVG(t.Grade)
    FROM SC AS t
    WHERE t.Cno = e.Cno
);
```

只有 S1 的 C1 成绩 85 高于该课均分 80.5．S1 的 C2 成绩刚好等于均分．

### 双重否定查询 { #exists }

`EXISTS` 只判断子查询是否有行返回．「选了全部课程」可以改写成「不存在一门课，该学生没有选」．从外向内依次固定学生、枚举课程、查找对应选课记录．

```sql
SELECT s.Sno
FROM Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM Course AS c
    WHERE NOT EXISTS (
        SELECT 1
        FROM SC AS e
        WHERE e.Sno = s.Sno AND e.Cno = c.Cno
    )
);
```

样例中只有 S1 符合要求．与[关系代数的除法](relational-model.md#division)对照时要留意候选范围．这里从全体学生出发，若课程表为空，就没有任何缺课的反例，所有学生都入选．从选课表投影学号出发，则只能得到有选课记录的学生．

## 数据更新

下面依次插入选课记录、录入成绩、删除该记录．`UPDATE` 和 `DELETE` 省略 `WHERE` 会作用于全表，练习时可以先用同样的条件查询，确认选中了哪些行．

```sql
INSERT INTO SC (Sno, Cno, Semester)
VALUES ('S4', 'C1', '20192');

UPDATE SC SET Grade = 88
WHERE Sno = 'S4' AND Cno = 'C1';

DELETE FROM SC
WHERE Sno = 'S4' AND Cno = 'C1';
```

也可以把子查询的结果一次插入另一张表．例如保存各专业当前的学生人数．

```sql
CREATE TABLE MajorCount (
    Smajor VARCHAR(40) PRIMARY KEY,
    Total INTEGER NOT NULL
);

INSERT INTO MajorCount (Smajor, Total)
SELECT Smajor, COUNT(*) FROM Student GROUP BY Smajor;
```

学生转专业后，统计表中的人数不会自动更新．若查询需要反映当前数据，可改用视图．

## 空值与三值逻辑 { #null }

插入时显式给出 `NULL`、省略允许为空且无其他默认值的列、更新时置空、外连接没有匹配行，都可能产生空值．空值参与普通算术运算通常仍得空值，参与普通比较得到未知（`UNKNOWN`）．判断是否为空要用 `IS NULL`，表达式 `NULL = NULL` 的结果为未知．

下面用 T、F、U 分别表示真、假、未知．

| $p$ | $q$ | `p AND q` | `p OR q` | `NOT p` |
| --- | --- | --- | --- | --- |
| T | T | T | T | F |
| T | F | F | T | F |
| T | U | U | T | F |
| F | T | F | T | T |
| F | F | F | F | T |
| F | U | F | U | T |
| U | T | U | T | U |
| U | F | F | U | U |
| U | U | U | U | U |

`WHERE` 和 `HAVING` 只保留结果为真的行或组．所以 `Grade < 60 OR Grade >= 60` 仍会漏掉尚未出分的记录．同样，若 `NOT IN` 的集合中混有空值，未匹配的行可能得到未知，可考虑用相关的 `NOT EXISTS` 表达「没有匹配行」．

## 视图 { #views }

普通视图是从基本表或其他视图导出的虚表．数据库保存它的定义，数据仍来自基本表．下面定义本专业的学生视图，再从中查姓名．

```sql
CREATE VIEW BD_Student AS
SELECT Sno, Sname, Smajor
FROM Student
WHERE Smajor = '大数据管理与应用'
WITH CHECK OPTION;

SELECT Sname FROM BD_Student ORDER BY Sno;
```

查询结果是林青、何雨．把视图定义代回查询，等价于直接在学生表上限定专业再查询，这个过程称为**视图消解**．列名可以沿用查询结果的列名，也可以在视图名后按顺序列出，如下所示．

```sql
CREATE VIEW MajorTotal (Major, Total) AS
SELECT Smajor, COUNT(*) FROM Student GROUP BY Smajor;
```

更新视图要能把操作明确地转换为对基本表的更新．对上面的 `BD_Student`，`WITH CHECK OPTION` 要求通过视图插入或修改后的行仍满足专业条件．`MajorTotal` 的每一行对应一组学生，人数的变化无法唯一对应到基本表的行，因此这类聚集视图通常不能直接更新．删除视图用 `DROP VIEW MajorTotal`，学生表及其中的数据仍然保留．
