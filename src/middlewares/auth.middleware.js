import { verifyToken } from "../utils/jwt.js";
import { HttpError } from "../utils/http-error.js";
export function auth(req, res, next) { try { const match = /^Bearer (.+)$/i.exec(req.get("authorization") || ""); if (!match) throw new Error(); const payload = verifyToken(match[1]); if (typeof payload.sub !== "string") throw new Error(); req.userId = payload.sub; next(); } catch { next(new HttpError(401, "Token inválido o ausente")); } }
