import { prisma } from "../config/prisma.js";
import { verifyToken } from "../utils/jwt.js";
import { createMessage } from "../services/message.service.js";
export async function broadcastMessage(io, message) { const members = await prisma.conversationMember.findMany({ where: { conversationId: message.conversationId }, select: { userId: true } }); io.to(members.map(m => `user:${m.userId}`)).emit("message:new", message); }
export function configureChatSocket(io) {
  io.use(async (socket, next) => { try { const payload = verifyToken(socket.handshake.auth.token); if (!payload.sub || !payload.exp || !await prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true } })) throw new Error(); socket.data.userId = payload.sub; socket.data.exp = payload.exp; next(); } catch { next(new Error("Autenticación inválida")); } });
  io.on("connection", socket => { socket.join(`user:${socket.data.userId}`); const timer = setTimeout(() => socket.disconnect(true), Math.max(0, socket.data.exp * 1000 - Date.now())); socket.on("disconnect", () => clearTimeout(timer));
    socket.on("message:send", async (data, callback) => { const reply = typeof callback === "function" ? callback : () => {}; try { if (Date.now() >= socket.data.exp * 1000) throw new Error("Token vencido"); const message = await createMessage(socket.data.userId, data); try { await broadcastMessage(io, message); } catch (e) { console.error("Falló la emisión", e); } reply({ ok: true, message }); } catch (e) { reply({ ok: false, error: "No se pudo enviar el mensaje" }); } });
  });
}
