import { Hono } from 'hono'
import type { PrismaClient } from './generated/prisma/client.js'
import withPrisma from './lib/prisma.js'

type ContextWithPrisma = {
  Variables: {
    prisma: PrismaClient
  }
}

const app = new Hono<ContextWithPrisma>()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/api/users', withPrisma, async c => {
  const prisma = c.get('prisma')
  const users = await prisma.user.findMany()
  return c.json(users)
})

app.post('/api/users', withPrisma, async c => {
  const prisma = c.get('prisma')
  const { name, email, password } = await c.req.json<{
  name: string
  email: string
  password: string
}>()

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: password,
      username: name
    },
    omit: { passwordHash: true },
  })

  return c.json(user, 201)
})

app.delete('/api/users/:id', withPrisma, async c => {
  const prisma = c.get('prisma')
  const id = c.req.param('id')
  await prisma.user.delete({
    where: { id }
  })

  return c.json({message: 'User deleted'})
})

app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Internal Server Error' }, 500)
})

export default app
