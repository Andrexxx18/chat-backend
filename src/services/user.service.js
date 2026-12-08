import { prisma } from "../config/prisma.js";
import { publicUser } from "../utils/public-user.js";
export const listUsers = userId => prisma.user.findMany({ where: { id: { not: userId } }, select: publicUser, take: 100, orderBy: { name: "asc" } });
