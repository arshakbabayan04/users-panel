import { sign } from "hono/jwt";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET is not defined");
}

export const generateToken = async (userId: string) => {
  return await sign(
    {
      sub: userId,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
      iat: Math.floor(Date.now() / 1000),
    },
    secret
  );
};