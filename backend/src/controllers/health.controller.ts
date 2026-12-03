import type { Request, Response } from "express";
import pool from "../config/database.js";

export async function getHealth(req: Request, res: Response) {
    try {
        await pool.query("SELECT 1");
        res.status(200).json({
            status: "ok",
            message: "HelpDesk API is running",
            database: "connected"
        });
    } catch (error) {
        res.status(503).json({
            status: "error",
            message: "Database connection failed",
            database: "disconnected"
        });
    }
}