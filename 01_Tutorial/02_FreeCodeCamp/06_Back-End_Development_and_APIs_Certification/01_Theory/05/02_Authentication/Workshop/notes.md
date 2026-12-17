Your authentication API is complete. The `"start"` script loads `.env` with `node --env-file .env`, so `PORT` and `JWT_SECRET` are available. Start the server:

    npm start

**NOTE:** Keep the server running, then click _Run Tests_. The tests exercise the full flow against `http://localhost:8800`:

| Request                                  | Expected                             |
| ---------------------------------------- | ------------------------------------ |
| `POST /api/auth/register`                | `201` + a `token`                    |
| `POST /api/auth/login`                   | `200` + a `token`                    |
| `GET /api/auth/profile` (no token)       | `401`                                |
| `GET /api/auth/profile` (valid token)    | `200` + the user                     |
| `GET /api/admin/users` (user token)      | `403`                                |
| `GET /api/admin/users` (admin token)     | `200` + users without `passwordHash` |
| `POST /api/auth/logout` then reuse token | `200`, then `401`                    |
