import { Hono } from "hono"
import { Prisma, type PrismaClient } from "../generated/prisma/client.js"
import withPrisma from "../lib/prisma.js"
import bcrypt from 'bcrypt'
import { generateToken } from "../lib/jwt.js"
import authMiddleware from "../middleware/auth.middleware.js"

type ContextWithPrisma = {
  Variables: {
    prisma: PrismaClient
  }
}

const authRoutes = new Hono<ContextWithPrisma>();

authRoutes.post("/register", withPrisma, async (c) => {
  const prisma = c.get("prisma");

  const { name, email, password } = await c.req.json<{
    name: string;
    email: string;
    password: string;
  }>();

  if (!name || !email || !password) {
    return c.json(
      { message: "All fields are required" },
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await prisma.user.findUnique({
    where: {
      email: normalizedEmail
    }
  });

  if (existingUser) {
    return c.json(
      { message: "Email already exists" },
      409
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.create({
      data: {
        username: name.trim(),
        email: normalizedEmail,
        passwordHash,
      },
    });

    return c.json({
      message: "Registration successful",
      user: {
        id: user.id,
        name: user.username,
        email: user.email,
        createdAt: user.createdAt,
      },
    }, 201);

  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return c.json(
        { message: "Email already exists" },
        409
      );
    }

    throw error;
  }

});

authRoutes.post("/login", withPrisma, async (c) => {
  const prisma = c.get("prisma");

  const { email, password } = await c.req.json<{
    email: string;
    password: string;
  }>();

  if (!email || !password) {
    return c.json(
      { message: "Email and password are required" },
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
  });

  if (!user) {
    return c.json(
      { message: "Invalid email or password" },
      401
    );
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    return c.json(
      { message: "Invalid email or password" },
      401
    );
  }

  if (user.isBlocked) {
    return c.json(
      { message: "Your account has been blocked" },
      403
    );
  }

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      lastLoginAt: new Date(),
    },
  });

  const token = await generateToken(user.id);

  return c.json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      name: user.username,
      email: user.email,
    },
  });
});

authRoutes.get("/me", withPrisma, authMiddleware, async (c) => {
  const prisma = c.get("prisma");
  const userId = c.get('userId');
  if (!userId) {
    return c.json({ message: "Unauthorized" }, 401);
  }

  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    omit: {
      passwordHash: true
    }
  });
  
  return c.json(user);
});

export default authRoutes;