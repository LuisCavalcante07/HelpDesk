import { Router } from "express";
import {login, getMe} from "../controllers/auth.controller.js"
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router()

router.post("/auth/login", login);
router.get("/auth/me", authenticate, getMe);

export default router