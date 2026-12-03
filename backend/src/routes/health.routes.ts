import { Router } from "express";
import { getHealth } from "../controllers/heatlh.controller.js";

const router = Router();

router.get("/health", getHealth);

export default router;