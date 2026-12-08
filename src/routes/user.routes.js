import { Router } from "express";
import { auth } from "../middlewares/auth.middleware.js";
import { getUsers } from "../controllers/user.controller.js";
const router = Router(); router.use(auth); router.get("/", getUsers); export default router;
