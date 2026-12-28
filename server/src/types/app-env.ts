import type { PrismaClient } from "../generated/prisma/client.js";

export type AppEnv = {
  Variables: {
    userId: string;
    prisma: PrismaClient;
  };
};