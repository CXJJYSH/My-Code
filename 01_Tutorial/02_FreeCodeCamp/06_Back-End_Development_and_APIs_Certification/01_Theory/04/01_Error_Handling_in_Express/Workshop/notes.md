# 1

- JSON.stringify()：JavaScript 数据 → JSON 字符串
- JSON.parse()：JSON 字符串 → JavaScript 数据

```js
app.set("json spaces", 2);
```

This tells Express to indent JSON responses with 2 spaces whenever res.json() is called.

# 2

Add a console.error call at the top of the error-handler body so every error is logged to the server's output:

```js
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Internal Server Error",
      status: err.status || 500,
    },
  });
});
```

Server-side logging is separate from the client response - the client gets clean JSON, while the server log gives you visibility into what went wrong.

# 3

Express has a built-in debug mode that logs every route registration, middleware call, and request match. Stop your server, then restart it with the DEBUG environment variable set:

```js
DEBUG=express:* node server.js
```

Watch the output as Express starts up - you will see each route and middleware being registered in order. Send a request with curl and observe how Express matches it step by step. When you are done exploring, stop the server with Ctrl + C.

```bash
node /workspaces/back-end-development-and-apis/build-a-bank-api (main) $ DEBUG=express:* node server.js
2026-12-15T15:52:12.562Z express:application set "x-powered-by" to true
2026-12-15T15:52:12.563Z express:application set "etag" to 'weak'
2026-12-15T15:52:12.563Z express:application set "etag fn" to [Function: generateETag]
2026-12-15T15:52:12.563Z express:application set "env" to 'development'
2026-12-15T15:52:12.564Z express:application set "query parser" to 'simple'
2026-12-15T15:52:12.564Z express:application set "query parser fn" to [Function: parse]
2026-12-15T15:52:12.564Z express:application set "subdomain offset" to 2
2026-12-15T15:52:12.564Z express:application set "trust proxy" to false
2026-12-15T15:52:12.564Z express:application set "trust proxy fn" to [Function: trustNone]
2026-12-15T15:52:12.564Z express:application booting in development mode
2026-12-15T15:52:12.564Z express:application set "view" to [Function: View]
2026-12-15T15:52:12.564Z express:application set "views" to '/workspaces/back-end-development-and-apis/build-a-bank-api/views'
2026-12-15T15:52:12.564Z express:application set "jsonp callback name" to 'callback'
2026-12-15T15:52:12.566Z express:application set "json spaces" to 2
Tiny Bank API running on http://localhost:9000...
```

# 4

`process.uptime()` returns the number of seconds the Node.js process has been running.

# 5

`process.memoryUsage()` returns an object with fields like heapUsed and heapTotal in bytes.

# 6

Add the same graceful shutdown logic for SIGINT - the signal sent when you press Ctrl + C in the terminal. Use the same pattern as SIGTERM:

```js
process.on("SIGINT", () => {
  console.log("SIGINT received. Closing server...");
  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
});
```

With both signals handled, your server will shut down cleanly whether it is stopped by a process manager or manually from the terminal.

# 7

Express 5 automatically catches errors thrown inside async route handlers and passes them to the error-handling middleware - no try/catch or next(err) required for unexpected errors.

Simplify the GET /accounts route by removing the try/catch wrapper entirely:

```js
// Before (Express 4 style)
app.get("/accounts", async (req, res, next) => {
  try {
    const accounts = await getAccounts();
    res.json(accounts);
  } catch (err) {
    next(err);
  }
});

// After (Express 5 style)
app.get("/accounts", async (req, res) => {
  const accounts = await getAccounts();
  res.json(accounts);
});
```

The next parameter is no longer needed in this handler because Express 5 handles the rejection automatically.

# 8

Congratulations - your Tiny Bank API is complete!

Congratulations - your Tiny Bank API is complete! Do a final manual test of the two key read endpoints to confirm everything works end-to-end with Express 5:

```bash
curl http://localhost:9000/accounts
curl http://localhost:9000/health
```

You built a REST API with structured JSON error responses, HTTP status codes (200, 400, 404, 409, 500), a health check endpoint, graceful shutdown handling, and clean Express 5 async error propagation - all without boilerplate try/catch blocks.

```bash
[
  {
    "id": 1,
    "owner": "Alice",
    "balance": 1000
  },
  {
    "id": 2,
    "owner": "Bob",
    "balance": 500
  },
  {
    "id": 3,
    "owner": "Charlie",
    "balance": 250
  }
]
```

```bash
{
  "status": "ok",
  "uptime": 365.590574113,
  "timestamp": "2026-12-15T16:25:29.755Z",
  "memoryUsage": {
    "rss": 60477440,
    "heapTotal": 17747968,
    "heapUsed": 9001104,
    "external": 2510219,
    "arrayBuffers": 146695
  }
}
```

2026.12.16 00:26
