import { Router } from "express";
import { auth } from "../middlewares/auth.middleware.js";
import * as c from "../controllers/conversation.controller.js";
const router = Router(); router.use(auth); router.post("/", c.create); router.get("/", c.list); router.get("/:id/messages", c.history); router.post("/:id/messages", c.send); export default router;
