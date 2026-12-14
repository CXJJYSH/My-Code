RESTful API 可以简单理解为：

**一种设计 API（接口）的规范，让前端和后端能够用统一、清晰的方式进行数据交互。**

你现在正在学习 Express，可以直接结合 Express 理解。

## **1. 先理解什么是 API**

假设你正在开发一个学生管理系统。

前端需要获取学生信息，但学生数据存储在后端数据库中。

于是前端向后端发送请求：

```
GET /api/students
```

后端查询数据库，然后返回：

```
[
    {
        "id": 1,
        "name": "Tom"
    },
    {
        "id": 2,
        "name": "Jerry"
    }
]
```

这个过程中，前端和后端进行数据交互的接口，就是 API。

## **2. RESTful 是什么？**

RESTful 是一种 API 设计风格。

它最重要的思想是：

**把数据看作资源，通过 HTTP 请求方法来决定对资源进行什么操作。**

例如，我们有一个学生资源：

`/api/students`

不同的 HTTP 方法代表不同的操作：

| HTTP 方法 | 作用         | 举例             |
| --------- | ------------ | ---------------- |
| GET       | 获取数据     | 获取学生列表     |
| POST      | 创建数据     | 添加一个学生     |
| PUT       | 完整更新数据 | 修改学生全部信息 |
| PATCH     | 部分更新数据 | 只修改学生姓名   |
| DELETE    | 删除数据     | 删除一个学生     |

这就是 RESTful API 最核心的部分。

## **3. 用 Express 实际写一下**

假设我们要开发一个学生管理 API：

```
import express from "express";

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Tom" },
    { id: 2, name: "Jerry" }
];

// 获取所有学生
app.get("/api/students", (req, res) => {
    res.json(students);
});

// 获取指定学生
app.get("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    res.json(student);
});

// 添加学生
app.post("/api/students", (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name
    };

    students.push(student);

    res.status(201).json(student);
});

// 删除学生
app.delete("/api/students/:id", (req, res) => {
    students = students.filter(
        s => s.id !== Number(req.params.id)
    );

    res.send("Student deleted");
});

app.listen(3000);
```

你会发现一个规律：

**同一个 URL，可以通过不同的 HTTP 方法实现不同的操作。**

例如：

- `GET /api/students`：获取学生。
- `POST /api/students`：创建学生。
- `DELETE /api/students/1`：删除 ID 为 1 的学生。

## **4. RESTful API 有哪些设计特点？**

记住下面几个就够了：

**① URL 表示资源，而不是操作**

推荐：

```
GET /api/students
DELETE /api/students/1
```

不推荐：

```
GET /api/getStudents
POST /api/deleteStudent/1
```

因为操作已经由 HTTP 方法表达了。

**② 使用 HTTP 方法表达操作**

GET 获取、POST 创建、PUT/PATCH 更新、DELETE 删除。

**③ 通常使用 JSON 交换数据**

例如：

```
{
    "id": 1,
    "name": "Tom"
}
```

**④ 使用合适的 HTTP 状态码**

| 状态码 | 含义           |
| ------ | -------------- |
| 200    | 请求成功       |
| 201    | 创建成功       |
| 400    | 请求有问题     |
| 401    | 未通过身份验证 |
| 403    | 没有权限       |
| 404    | 资源不存在     |
| 500    | 服务器内部错误 |

## **5. 最后用一句话总结**

**API**：前后端沟通的接口。

**REST**：一种 API 设计风格。

**RESTful API**：遵循 REST 设计风格的 API。

你目前学习 Express 时，只需要先牢牢记住：

1. URL 表示资源，例如 `/api/users`。
2. HTTP 方法表示操作，例如 GET、POST、PUT、DELETE。
3. 请求和响应通常使用 JSON。
4. 使用 HTTP 状态码表示请求结果。

**注意：RESTful 不是 Express 的某个功能，也不是一套必须安装的库，而是一种设计 API 的理念和规范。**

2026.12.14 16:17
