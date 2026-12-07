接下来，在终端中输入以下命令：

```bash
mkdir my-app
cd my-app
npm init -y
npm install express
```

这就是 Express 中的路由——它就是定义你的应用如何响应不同请求。

在 Express 中，路由路径 是决定服务器如何响应传入请求的 URL 模式。

一旦你在路由器上定义了路由，就可以用 app.use() 将它挂载到你的主应用中。

使用路由的好处
使用路由器有几个好处：

关注点分离

你可以在不同文件中定义路由，这提升了应用的组织性和可读性。

代码复用
路由器可以在应用的不同部分甚至不同项目中复用。

主文件更简洁
你不用把主 app.js 或 server.js 文件塞满各种路由定义，可以把它们放到路由器里，让主文件专注于配置和设置。

如何在 Express 中提供静态文件？
在 Web 应用中，提供静态文件是一个常见需求。静态文件包括图像、CSS 文件、客户端 JavaScript、字体以及其他不会动态变化的资源。

Express 通过其内置的 express.static() 中间件，使得提供这些文件变得简单。

当用户发出请求时，例如访问 http://localhost:3000/index.html，Express 会检查请求的文件是否存在于 public 目录中。如果文件存在，Express 会直接将其发送给浏览器。如果文件不存在，express.static() 会将请求传递给下一个中间件。如果后续没有中间件或路由处理该请求，Express 会返回 404 响应。

要实现这一点，你需要一个名为 public 的文件夹来保存静态文件。一个典型的项目结构可能如下：

```bash
my-app/
│
├── app.js
└── public/
    ├── index.html
    ├── styles.css
    └── image.png
```

假设你的应用有如下文件结构：

```bash
my-app/
│
├── app.js
│
├── public/
│   ├── index.html
│   └── styles.css
│
└── images/
    └── image.png
```

下面是如何注册多个目录来提供静态文件：

```js
app.use(express.static(path.join(__dirname, "public")));
app.use("/images", express.static(path.join(__dirname, "images")));
```

这里我们像之前一样使用

```js
app.use(express.static(path.join(__dirname, "public")));
```

这意味着 public 目录中的文件从根路径提供，就像之前一样。

但如果你看下一行，会看到我们将 "/images" 作为第一个参数传给 app.use()，后面跟着

```js
express.static(path.join(__dirname, "images"));
```

在这种情况下，"/images" 是一个挂载路径，它告诉 Express 只有当收到 /images 路径的请求时才使用这个中间件。此时，express.static() 被触发，查找 images 目录中的文件。

所以根据这个配置，以下请求的处理方式如下：

GET http://localhost:3000/styles.css：Express 在 public 目录查找 styles.css，找到文件后发送给客户端。

GET http://localhost:3000/images/image.png：由于请求以 /images 开头，Express 在 images 目录查找 image.png，找到文件后发送给客户端。

5.

在 Express 中，res.status(code) 做什么？

发送描述服务器当前状态的 JSON 对象。
读取随传入请求发送的状态码。
错误。

将客户端重定向到与给定代码匹配的 URL。
设置状态码，通常与 res.send() 链式调用。
正确！
