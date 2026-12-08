import { z } from "zod";
export const uuid = z.string().uuid();
const email = z.string().trim().toLowerCase().email();
const password = z.string().min(8).refine(s => Buffer.byteLength(s, "utf8") <= 72, "La contraseña supera 72 bytes");
export const registerSchema = z.object({ name: z.string().trim().min(2).max(100), email, password });
export const loginSchema = z.object({ email, password: z.string().min(1) });
export const conversationSchema = z.object({ title: z.string().trim().min(1).max(100).optional(), memberIds: z.array(uuid) });
export const messageSchema = z.object({ conversationId: uuid, content: z.string().trim().min(1).max(4000) });
export const paginationSchema = z.object({ limit: z.coerce.number().int().min(1).max(100).default(30), before: uuid.optional() });
