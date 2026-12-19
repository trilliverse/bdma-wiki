# 数据库完整性

数据库的**完整性**指数据的正确性和相容性．各项数据既要满足本身的语义要求，也要与其他相关数据相容．

## 完整性与安全性 { #comparison }

| 比较 | [安全性](security.md) | 完整性 |
| --- | --- | --- |
| 防范对象 | 非法用户或未经授权的操作 | 不符合业务语义的数据 |
| 选课例子 | 学生尝试把自己的成绩改为 90 分 | 有录入权限的教师把成绩填成 900 分 |
| 控制手段 | 身份鉴别、权限检查等 | 主码、外码、取值检查等 |

两种控制可以作用于同一次更新．即使教师有权修改成绩，录入的分数仍须通过范围检查．如果将 85 分误录为 86 分，两个值都在合法范围内，这类错误需要通过核对原始记录才能发现．

数据库管理系统（DBMS）的完整性控制包括**约束定义、完整性检查和违约处理**．以下以[学生、课程和选课](sql.md#tables)为例，介绍用结构化查询语言（SQL）定义完整性约束的方法．

## 实体完整性

单属性主码可以在列定义后直接写 `PRIMARY KEY`，也可以单独写成表级约束．多个属性共同组成一个主码时，必须在表级一起声明．

```sql
PRIMARY KEY (Sno, Cno)
```

这表示同一个学号可以出现在多行，同一课程号也可以出现在多行，但二者的组合必须唯一，且两个分量都不能取空值．现有（S1，C1）时再插入（S1，C1），即使新记录的学期不同也会被拒绝．若要允许重修，需重新考虑[选课记录的标识](design.md#conversion)．

## 参照完整性

用 `FOREIGN KEY` 指定外码，用 `REFERENCES` 指明参照哪个表的哪些列．

```sql
FOREIGN KEY (Sno) REFERENCES Student(Sno),
FOREIGN KEY (Cno) REFERENCES Course(Cno)
```

插入选课记录时，系统检查学生和课程是否存在．反过来，删除学生或修改其学号时，也要检查是否已有选课记录引用这个学号．常见处理方式有以下几种．

| 处理方式 | 以删除被参照的学生为例 |
| --- | --- |
| 拒绝操作 | 仍有选课记录引用该学生时拒绝删除 |
| `ON DELETE CASCADE` | 同时删除该学生的选课记录 |
| `ON DELETE SET NULL` | 将引用列置空，要求该列允许为空 |

本例 `SC.Sno` 是主码的一部分，不能置空．课程表中的先修课号 `Cpno` 则允许为空．如果业务规定删除先修课时取消对应的先修要求，可以在该外码上采用置空处理．修改被参照的键值时可用 `ON UPDATE` 指定相应动作．

## 用户定义的完整性

属性上的约束限制单列的取值．`NOT NULL` 要求非空，`UNIQUE` 限制重复，`CHECK` 检查给定条件．例如

```sql
Grade SMALLINT CHECK (Grade BETWEEN 0 AND 100)
```

这里允许成绩暂缺．`CHECK` 在条件为假时拒绝该行，空值参与范围比较得到[未知](sql.md#null)，因此能通过检查．若成绩必须填写，还要加 `NOT NULL`．同理，用 `UNIQUE` 表达候选码的唯一性时，还应明确要求非空．

元组上的约束可以同时涉及多列．例如，在开课表中，已选人数必须非负且不能超过该教学班的人数上限．

```sql
CREATE TABLE Offering (
    ClassId  INTEGER PRIMARY KEY,
    Capacity INTEGER NOT NULL CHECK (Capacity >= 0),
    Enrolled INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT valid_size CHECK (Enrolled BETWEEN 0 AND Capacity)
);
```

## 完整性约束的命名与修改

`CONSTRAINT` 后面跟约束名和约束定义．命名后可以单独删除或调整约束．例如将开课人数的要求改为每班最多 60 人，同时仍不能超过本班容量．

```sql
ALTER TABLE Offering DROP CONSTRAINT valid_size;
ALTER TABLE Offering ADD CONSTRAINT valid_size
    CHECK (Enrolled BETWEEN 0 AND Capacity AND Enrolled <= 60);
```

新增约束时，已有数据也要满足新条件．实际修改前应先找出不合要求的行，在支持事务性表结构变更的系统中可把两步放进同一事务．涉及更复杂的业务处理时还可以使用触发器，在指定事件发生时由系统自动执行相应操作．
