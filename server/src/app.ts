import { Hono } from 'hono'
import authRoutes from './routes/auth.routes.js'
import usersRoutes from './routes/users.routes.js'
import type { AppEnv } from './types/app-env.js'
import 'dotenv/config';

const app = new Hono<AppEnv>()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route("/api/auth", authRoutes);
app.route("/api/users", usersRoutes);


app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Internal Server Error' }, 500)
})

export default app
