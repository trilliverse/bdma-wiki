# 数据库安全性

数据库的**安全性**是指保护数据库，防止非法使用造成数据泄露、篡改或破坏．例如，学生可以查询自己的成绩，只有获得相应权限的教师才能录入成绩．学生自行修改成绩属于越权操作，系统应当拒绝．

## 安全性控制

用户提出请求后，系统先鉴别身份，再检查这个用户是否有权对指定对象执行相应操作．数据库管理系统（DBMS）把权限信息登记在数据字典中，访问时据此检查．

| 措施 | 作用 |
| --- | --- |
| 用户身份鉴别 | 核实请求者的身份 |
| 存取控制 | 判断能否访问指定对象，允许做哪些操作 |
| 视图机制 | 只向用户开放所需的行和列，同时限制直接访问基本表的权限 |
| 审计 | 记录操作的用户、时间、对象和内容，便于事后追查 |
| 数据加密 | 保护存储或传输中的数据内容 |

### 自主存取控制

自主存取控制（DAC）允许有授权资格的用户决定授权对象、权限范围以及是否允许转授．同一用户对不同对象、不同用户对同一对象都可以有不同权限．例如教务助理能查看选课名单，却不能改成绩．

### 强制存取控制

强制存取控制（MAC）由系统统一执行访问规则．用户及代表用户的进程是**主体**，表、文件、索引、视图等是**客体**．主体的敏感度标记是许可证级别，客体的敏感度标记是密级．

按课程介绍的保密模型，级别从高到低可分为绝密、机密、可信、公开．在通过自主存取控制检查后，还要比较两种标记．

- **读**要求主体级别大于或等于客体密级，防止低级别主体读取高密级数据．
- **写**要求主体级别小于或等于客体密级，防止主体把已读的高密级内容写入低密级对象．

例如机密级主体可以读取公开资料，但不能把机密内容写进公开文件．

## 授权与收回权限 { #grant }

写结构化查询语言（SQL）授权语句时，先确定**操作类型和数据库对象**，再确定接受权限的用户或角色．以下例子沿用[选课数据库](sql.md#tables)，假设已有用户 `teacher` 和 `assistant`，语句由有相应授权资格的用户执行．

```sql
GRANT SELECT, UPDATE (Grade) ON TABLE SC TO teacher;
GRANT SELECT ON TABLE Course TO teacher WITH GRANT OPTION;
```

第一句允许教师查询选课表，修改权限则限定在成绩列．第二句允许教师查询课程表，并将该权限转授给其他用户．例如，教师可向助理授予课程表的查询权限．

```sql
GRANT SELECT ON TABLE Course TO assistant;
```

对象拥有者收回授予教师的权限时，若助理的权限仅来自这条授权链，使用 `RESTRICT` 会因为存在依赖授权而失败，使用 `CASCADE` 则一并撤销依赖这条链的授权．

```sql
REVOKE SELECT ON TABLE Course FROM teacher CASCADE;
```

若助理还通过其他角色获得了同一权限，仍然能查询课程表．`REVOKE` 收回的是指定授权，判断用户最终能否访问还要看其他授权途径．

- `ALL PRIVILEGES` 表示对相应对象可授予的全部权限．
- `PUBLIC` 表示所有用户．
- 授予用 `TO`，收回用 `FROM`．只收回转授权限可以写 `REVOKE GRANT OPTION FOR SELECT ON TABLE Course FROM teacher CASCADE`．

## 数据库角色

**角色**是有名字的一组权限．如果多名助理都需要查学生名单和课程信息，可以先把权限授给角色，再把角色授给用户．

```sql
CREATE ROLE teaching_staff;
GRANT SELECT ON TABLE BD_Student, Course TO teaching_staff;
GRANT teaching_staff TO assistant;
```

这里的 [`BD_Student`](sql.md#views) 只包含本专业学生．角色成员资格的 `WITH ADMIN OPTION` 允许接受者把这个角色再授给其他用户，和对象权限的 `WITH GRANT OPTION` 要分开看．

```sql
REVOKE SELECT ON TABLE Course FROM teaching_staff;
REVOKE teaching_staff FROM assistant;
```

第一句改变角色拥有的权限，会影响通过这个角色取得权限的所有成员．第二句只收回助理的角色成员资格．
