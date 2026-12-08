import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import { publicUser } from "../utils/public-user.js";
import { createToken } from "../utils/jwt.js";
import { HttpError } from "../utils/http-error.js";
export async function registerUser(data) {
  try { const user = await prisma.user.create({ data: { ...data, password: await bcrypt.hash(data.password, 10) }, select: publicUser }); return { user, token: createToken(user.id) }; }
  catch (e) { if (e.code === "P2002") throw new HttpError(409, "El correo ya está registrado"); throw e; }
}
export async function loginUser({ email, password }) {
  const found = await prisma.user.findUnique({ where: { email } });
  if (!found || !(await bcrypt.compare(password, found.password))) throw new HttpError(401, "Credenciales inválidas");
  const { id, name } = found; const user = { id, name, email: found.email }; return { user, token: createToken(id) };
}
