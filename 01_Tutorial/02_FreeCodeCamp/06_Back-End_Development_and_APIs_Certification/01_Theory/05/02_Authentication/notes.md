# 1 认证和授权是如何工作的？

认证是打开前门的钥匙，而授权决定你进入室内后可以进入哪些房间。

# 2 JSON Web Token 是什么？

在上一节课中，你学习了后端服务器如何在登录时识别用户。但用户登录后会发生什么？当他们导航到新页面时，服务器如何记住他们的身份？这就是 JSON Web Token（JWT）发挥作用的地方。

## 什么是 JWT？

通俗地说，JWT 是服务器在用户成功登录后发给用户的一张数字钥匙卡。用户在每次后续请求时向服务器出示这张钥匙卡，以证明他们的身份，而无需重新输入密码。

四步认证流程
服务器不再在自己的内存中记住每个活跃用户，而是通过一个简单的四步流程将责任转移给客户端：

1. 登录： 用户将用户名和密码或其他登录方式发送给服务器。

2. 签发： 服务器将凭证与注册时保存的凭证进行验证。如果正确，服务器生成一个 JWT 并发送给用户。

3. 保存： 客户端接收 JWT 并保存它，通常保存在浏览器 cookie 或本地存储中。

4. 请求： 对于每个未来对受保护路由的请求，客户端会自动携带 JWT。服务器验证令牌并授予访问权限。

## JWT 的组成部分

JWT 看起来像一串长而混乱的字符。它由三个不同部分组成，之间用两个点分隔，如下所示：

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OCIsIm5hbWUiOiJKYW5lIERvZSIsImFkbWluIjp0cnVlLCJpYXQiOjE1MTYyMzkwMjJ9.Lfu39gE9OI8rhPXbmJMorXTtVappkNMw9xq-M4HXttA
第一部分是 头部，第二部分是 体，第三部分是 签名。

## 头部

头部 是一个编码的 JSON 对象，告诉服务器令牌的类型（JWT）以及用于保护它的哈希算法，比如 HMAC SHA256。

## 负载

体 是令牌的中间部分。它包含实际的数据，或者说是关于用户的“声明”。这里存储的信息包括用户 ID、用户名或账户角色，比如管理员或用户。

一个重要的安全提示是，头部和体只是编码（Base64），而非加密。这意味着任何人都可以轻松解码并读取其中的数据。所以，绝不要在 JWT 体中存储敏感数据，比如明文密码或信用卡号码。

## 签名

签名 是令牌的最后也是最关键的部分。服务器将编码后的头部和体与只有服务器知道的密钥混合，然后进行哈希运算生成签名。

## JWT 的安全性

签名防止篡改。如果用户试图解码令牌，将角色从“user”改为“admin”，然后重新编码，签名将不再匹配被篡改的数据。

当服务器收到被修改的令牌时，会尝试用其密钥重新生成签名。由于体已更改，计算出的签名与令牌中的签名不匹配，服务器会立即以 401 未授权状态码拒绝请求。

简而言之，JWT 允许无状态认证。服务器无需在数据库中保存会话数据，只需信任令牌，因为签名证明了令牌是服务器自己创建的。

# 3 什么是跨站请求伪造？

在前两节课中，你学习了如何验证用户同一性并使用 cookies 维护他们的会话。然而，自动随每个请求发送 cookies 会引入一种独特的安全漏洞，称为跨站请求伪造（CSRF）。

CSRF 是一种攻击，它迫使已认证的用户在他们当前登录的 web 应用上执行不想要的操作。在 CSRF 攻击中，恶意网站欺骗受害者浏览器向你的后端服务器发出欺诈请求，利用服务器对用户浏览器 cookie 的信任。

## 一个 CSRF 示例

为了理解 CSRF，考虑以下银行应用的逐步示例：

1. 准备阶段： 你登录你的银行网站，比如 trusted-bank.com。银行验证你的凭证并将会话令牌存储在你的浏览器 cookie 中。

2. 陷阱： 你没有退出银行账户，打开一个新的浏览器标签页，访问一个恶意网站，比如 evil-hacker-site.com。

3. 触发： 恶意网站包含一个隐藏的脚本或表单，自动向银行后端提交请求，比如 POST trusted-bank.com/transfer?amount=1000&to=hacker。

4. 执行： 因为你仍然登录着银行，浏览器会自动将银行会话 cookie 附加到该请求中。银行服务器看到有效的 cookie，认为这是你有意发出的请求，于是转账给黑客。

这里的关键是，恶意网站无法直接读取你的 cookie 或窃取你的数据。它只是利用了浏览器自动将 cookie 附加到任何发往目标服务器的请求这一事实。

## 防御 CSRF

主要有两种防御措施：SameSite Cookie 属性 和 CSRF 令牌。

### SameSite Cookie 属性

最简单的防御是为你的 cookies 设置 SameSite 属性。这告诉浏览器何时允许随跨站请求发送 cookie。

SameSite=Strict： 如果请求来自第三方网站，浏览器绝不发送 cookie。

SameSite=Lax： 浏览器只在用户安全导航到目标站点时允许发送 cookie，比如点击普通链接，但会阻止跨站表单提交或 API 请求时发送 cookie。

### CSRF 令牌

为了更强的保护，后端框架使用 CSRF 令牌。当用户加载页面时，后端生成一个随机、唯一且不可预测的令牌，并将其附加到前端表单或会话中。

当客户端提交请求时，必须在自定义请求头或表单数据中包含该令牌。后端将提交的令牌与保存在用户会话中的令牌进行比较。因为恶意网站无法访问你的前端来复制这个秘密令牌，任何伪造的跨站请求都缺少该令牌，验证失败。

通过实施这些策略，你确保到达后端的请求是用户的有意操作，而不是恶意方强迫的未授权操作。

# 4 Passport.js 的用途是什么？

设置自定义认证需要编写大量手动逻辑。你必须处理读取请求头、提取 cookie、验证签名以及管理误差。

虽然自己构建这些对学习很有帮助，但为每个生产应用都这样做既耗时又容易出现安全疏漏。这就是开发者使用 Passport.js 的原因。

Passport.js 是 Node.js 的认证中间件。它作为一个有组织的框架，标准化了你认证请求的方式。它处理底层的认证细节，让你专注于应用的业务逻辑。

Passport.js 的核心理念是每个应用需要不同的登录方式，但底层的认证流程应保持一致。Passport 通过名为 Strategies 的模块化插件实现了这种灵活性。

## Passport 策略

你无需为每种认证方法编写自定义代码，只需安装所需的特定策略。目前有超过 500 种策略，涵盖了几乎所有现有的认证方法。其中一些是：

- passport-local： 处理针对你自己数据库的传统用户名和密码认证。

- passport-jwt： 通过从传入请求中提取和验证 JSON Web 令牌来保护 API 端点。

- passport-google-oauth20： 允许用户使用现有的 Google 账户即时登录。

- passport-facebook： 通过 OAuth 2.0 使用 Facebook 账户登录。

- passport-github2： 允许用户使用 GitHub 账户即时登录。

通过将认证拆分为不同的策略，Passport 让你的应用可以无缝扩展。如果你今天使用用户名/密码系统，决定下个月添加“使用 Google 登录”，你无需重写整个认证代码。只需安装 Google 策略并将其接入 Passport 即可。

## 设置 Passport

要在 Express 应用中使用 Passport，必须安装核心 Passport 包和你计划使用的特定策略。对于标准的用户名和密码设置，在终端运行以下命令：

```js
npm install passport passport-local
```

安装完成后，需要将 Passport 集成到你的 Express 应用设置中。这必须在定义路由之前完成：

```js
const express = require("express");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const app = express();

// initialize Passport middleware
app.use(passport.initialize());

// configure Passport to use the Local Strategy
passport.use(
  new LocalStrategy((username, password, done) => {
    // your database look-up and password verification logic goes here
  }),
);
```

## 认证请求

Passport 作为中间件顺利集成到标准 Express 路由系统中。当用户向你的登录路由提交凭据时，Passport 会拦截请求，将数据传递给你配置的策略，并评估结果。

```js
app.post("/login", passport.authenticate("local"), (req, res) => {
  // if this function runs, then authentication was successful
  res.send(`Welcome back, ${req.user.username}!`);
});
```

如果策略成功验证用户，Passport 会自动处理两个关键任务：

1. 会话管理： 它触发辅助函数，将一小部分用户数据存储在会话 cookie 中。

2. 请求装饰： 它将经过认证的用户对象直接附加到传入请求的 req.user 上。

一旦 req.user 被填充，应用中后续的任何中间件或路由处理程序都能立即知道谁已登录，并基于其同一性做出授权决策。

Passport 为你的 Node.js 应用管理用户同一性提供了一套一致、安全且适合生产环境的基础。

# 5 Helmet.js 的用途是什么？

在构建网页应用时，你的后端服务器不仅仅是发送数据，它还以 HTTP 响应头的形式向浏览器发送隐藏信息。

默认情况下，Express 的配置会暴露有关你的服务器技术的细节。攻击者可以利用这些默认头部查找你应用中的漏洞。这就是开发者使用 Helmet.js 的原因。

Helmet.js 是一个针对 Node.js 应用的安全性中间件集合。它通过自动设置、修改或移除特定的 HTTP 头部，充当保护盾牌。

通过管理这些头部，Helmet 帮助保护你的应用免受常见的网页漏洞、恶意脚本和数据嗅探攻击。

Helmet 不需要你手动配置数十个安全协议，而是开箱即用地配置了一套较小的中间件函数。安装只需一个终端命令：

```bash
npm install helmet
```

要将这层安全保护应用到整个 Express 应用，你只需一行代码：

```js
const express = require("express");
const helmet = require("helmet");

const app = express();

// apply Helmet security middleware
app.use(helmet());
```

将 app.use(helmet()) 放在中间件栈的顶部，Helmet 会拦截每个发出的响应并安全地配置你的 HTTP 头部。

初始化 Helmet 后，它会自动处理几个关键的安全任务。以下是它设置的最重要配置：

1. 隐藏服务器技术（X-Powered-By）：默认情况下，Express 会通过发送头部 X-Powered-By: Express 来自我宣传。这会告诉黑客你的后端运行的具体技术，使他们能够针对特定版本的错误进行攻击。Helmet 会完全移除这个头部，迫使攻击者盲猜你的底层设置。

2. 缓解跨站脚本攻击（Content-Security-Policy）：内容安全策略（CSP）是防御跨站脚本（XSS）攻击最强有力的手段之一。Helmet 设定严格规则，定义浏览器允许从哪里加载脚本、图像和样式。这防止恶意注入者在你的用户浏览器中运行未授权的脚本。

3. 防止点击劫持（X-Frame-Options）：点击劫持发生在恶意网站将你的网站嵌入一个不可见的 iframe 中，诱骗用户点击他们本不想点击的按钮。Helmet 将 X-Frame-Options 头部设置为 SAMEORIGIN，确保你的网站不能被外部不受信任的域嵌入。

4. 强制安全连接（Strict-Transport-Security）：Helmet 迫使浏览器仅通过安全的 HTTPS 连接与你的服务器通信，而非不安全的 HTTP。这保护数据不被同一网络上的攻击者截获。

总之，Helmet 为生产环境应用提供了重要的防护层。虽然它不会修复你自定义代码中的错误，但它能立即强化你的服务器配置，抵御自动扫描器和常见的利用技术。

# 6 认证必须始终先发生，然后才是授权。
