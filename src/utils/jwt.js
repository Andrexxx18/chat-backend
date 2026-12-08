import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
export const createToken = id => jwt.sign({}, env.JWT_SECRET, { algorithm: "HS256", subject: id, expiresIn: "8h" });
export const verifyToken = token => jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
