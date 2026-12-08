import { createConversation, listConversations } from "../services/conversation.service.js";
import { createMessage, listMessages } from "../services/message.service.js";
import { conversationSchema } from "../validators/schemas.js";
import { broadcastMessage } from "../sockets/chat.socket.js";
export const create = async (req, res) => res.status(201).json(await createConversation(req.userId, conversationSchema.parse(req.body)));
export const list = async (req, res) => res.json(await listConversations(req.userId));
export const history = async (req, res) => res.json(await listMessages(req.userId, req.params.id, req.query));
export async function send(req, res) { const message = await createMessage(req.userId, { conversationId: req.params.id, content: req.body?.content }); try { await broadcastMessage(req.app.get("io"), message); } catch (e) { console.error("Falló la emisión", e); } res.status(201).json(message); }
