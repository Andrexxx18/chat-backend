import { prisma } from "../config/prisma.js";
import { requireMembership } from "./conversation.service.js";
import { messageSchema, uuid, paginationSchema } from "../validators/schemas.js";
import { publicUser } from "../utils/public-user.js";
import { HttpError } from "../utils/http-error.js";
export async function createMessage(userId, input) {
  const { conversationId, content } = messageSchema.parse(input); await requireMembership(userId, conversationId);
  return prisma.message.create({ data: { conversationId, content, senderId: userId }, include: { sender: { select: publicUser } } });
}
export async function listMessages(userId, id, query) {
  const conversationId = uuid.parse(id); const { limit, before } = paginationSchema.parse(query); await requireMembership(userId, conversationId);
  let cursor; if (before) { cursor = await prisma.message.findFirst({ where: { id: before, conversationId } }); if (!cursor) throw new HttpError(400, "Cursor inválido"); }
  const rows = await prisma.message.findMany({ where: { conversationId, ...(cursor ? { OR: [{ createdAt: { lt: cursor.createdAt } }, { createdAt: cursor.createdAt, id: { lt: cursor.id } }] } : {}) }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: limit + 1, include: { sender: { select: publicUser } } });
  const more = rows.length > limit; const page = rows.slice(0, limit); return { messages: page.reverse(), nextCursor: more ? page[0].id : null };
}
