import type { MiddlewareHandler } from "hono/types";
import { verify } from "hono/jwt";
import type { AppEnv } from "../types/app-env.js";

const authMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  const authHeader = c.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json(
      { message: "Unauthorized" },
      401
    );
  }

  const token = authHeader.slice(7);
  try {
    const payload = await verify(
      token,
      process.env.JWT_SECRET!,
      "HS256"
    );

    if (typeof payload.sub !== "string") {
      return c.json(
        { message: "Invalid token payload" },
        401
      );
    }

    const prisma = c.get("prisma");

    const user = await prisma.user.findUnique({
      where: {
        id: payload.sub,
      },
    });

    if (!user) {
      return c.json(
        { message: "User not found" },
        401
      );
    }

    if (user.isBlocked) {
      return c.json(
        { message: "Your account has been blocked" },
        401
      );
    }

    c.set("userId", payload.sub);

  } catch {
    return c.json(
      { message: "Invalid or expired token" },
      401
    );
  }

  await next();
};

export default authMiddleware;