import { registerSchema, loginSchema } from "../validators/schemas.js";
import { registerUser, loginUser } from "../services/auth.service.js";
export const register = async (req, res) => res.status(201).json(await registerUser(registerSchema.parse(req.body)));
export const login = async (req, res) => res.json(await loginUser(loginSchema.parse(req.body)));
