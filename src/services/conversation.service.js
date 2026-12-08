import { prisma } from "../config/prisma.js";
import { HttpError } from "../utils/http-error.js";
import { publicUser } from "../utils/public-user.js";
export async function requireMembership(userId, conversationId) {
  if (!await prisma.conversationMember.findUnique({ where: { userId_conversationId: { userId, conversationId } } })) throw new HttpError(403, "No perteneces a esta conversación");
}
export async function createConversation(userId, { title, memberIds }) {
  const ids = [...new Set([userId, ...memberIds])];
  if (ids.length < 2) throw new HttpError(400, "Se requieren al menos dos participantes");
  if (await prisma.user.count({ where: { id: { in: ids } } }) !== ids.length) throw new HttpError(400, "Uno o más usuarios no existen");
  return prisma.conversation.create({ data: { title, members: { create: ids.map(id => ({ userId: id })) } }, include: { members: { include: { user: { select: publicUser } } } } });
}
export const listConversations = userId => prisma.conversation.findMany({ where: { members: { some: { userId } } }, include: { members: { include: { user: { select: publicUser } } } }, orderBy: { createdAt: "desc" } });
