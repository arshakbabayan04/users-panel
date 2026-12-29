import { Hono } from "hono";
import type { AppEnv } from "../types/app-env.js";
import withPrisma from "../lib/prisma.js";
import authMiddleware from "../middleware/auth.middleware.js";


const usersRoutes = new Hono<AppEnv>();

usersRoutes.get("/", withPrisma, authMiddleware, async (c) => {
  const prisma = c.get("prisma");

  const users = await prisma.user.findMany({
    omit: {passwordHash: true, emailVerificationTokenHash: true, emailVerificationExpiresAt: true},
    orderBy: {
      lastLoginAt: "desc",
    }
  });

  return c.json(users);
})

usersRoutes.patch("/block", withPrisma, authMiddleware, async (c) => {
  const prisma = c.get("prisma");

  const { userIds }: {userIds: string[]} = await c.req.json()
  if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
    return c.json({ message: "Invalid userIds" }, 400);
  }
  const result = await prisma.user.updateMany({
    where: {
      id: {
        in: userIds
      }
    },
    data: {
      isBlocked: true
    }
  })

  return c.json({
    message: 'Users blocked',
    count: result.count,
  });
})

usersRoutes.patch("/unblock", withPrisma, authMiddleware, async (c) => {
  const prisma = c.get("prisma");

  const { userIds }: {userIds: string[]} = await c.req.json()
  if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
    return c.json({ message: "Invalid userIds" }, 400);
  }
  const result = await prisma.user.updateMany({
    where: {
      id: {
        in: userIds
      }
    },
    data: {
      isBlocked: false
    }
  })

  return c.json({
    message: 'Users unblocked',
    count: result.count,
  });
})

usersRoutes.delete("/delete", withPrisma, authMiddleware, async (c) => {
  const prisma = c.get("prisma");

  const { userIds }: {userIds: string[]} = await c.req.json()
  if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
    return c.json({ message: "Invalid userIds" }, 400);
  }
  const result = await prisma.user.deleteMany({
    where: {
      id: {
        in: userIds
      }
    }
  })

  return c.json({
    message: 'Users deleted',
    count: result.count,
  });
})

usersRoutes.delete("/delete-unverified", withPrisma, authMiddleware, async (c) => {
  const prisma = c.get("prisma");

  const result = await prisma.user.deleteMany({
    where: {
      verifiedAt: null,
    },
  });

  return c.json({
    message: "Unverified users deleted",
    count: result.count,
  });
});

export default usersRoutes;