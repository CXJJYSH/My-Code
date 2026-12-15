# Express 4 辅助函数

```js
function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

app.get(
  "/user",
  asyncHandler(async (req, res) => {
    const user = await getUserFromDatabase();
    res.send(user);
  }),
);
```

执行过程是：

1. getUser 被传给 asyncHandler，成为参数 fn。
2. asyncHandler 返回一个新函数。
3. Express 接收这个新函数，作为路由处理器。
4. 当用户访问 /user 时，Express 才调用这个新函数。
5. 新函数执行 getUser，并负责捕获错误。

勉强看懂。

# 如何处理 404 错误

404 错误有点不同。它们发生在没有路由匹配请求时。

你可以用这个中间件来处理它们：

```js
app.use((req, res, next) => {
  res.status(404).send("Sorry, that route does not exist.");
});
```

重要：这应该放在你的路由之后，但在错误处理中间件之前。

# Express 中错误处理的最佳实践

1. 始终将你的错误处理器中间件放在最后。
2. 单独处理 404 错误。
3. 使用 next(err) 转发那些不会被自动捕获的错误，比如 Express 4 中 async/await 路由里的错误，或者任何 Express 版本中的异步回调错误。

在生产环境中，不要向用户发送堆栈追踪。应在内部记录详细信息，并返回用户友好的消息。
