import type { Request, Response } from "express";
import * as authService from "../services/auth.service.js";
import { loginSchema } from "../schemas/auth.schema.js";
import AppError from "../utils/app-error.js";

export async function login(req: Request, res: Response){
    try {
        const result = loginSchema.safeParse(req.body);

        if(!result.success){
            res.status(400).json({message: "Validation failed", errors: result.error.issues});
            return;
        }

        const loginResult = await authService.login(result.data);
        res.status(200).json(loginResult)
    } catch (error) {
        if(error instanceof AppError){
            res.status(error.statusCode).json({message: error.message});
            return
        }

        console.error(error);
        res.status(500).json({message: "Validation failed"})
    }
}

export async function getMe(req: Request, res: Response) {
    try {
        const userId = req.userId;
        if(!userId){
            res.status(401).json({message: "Authentication required"});
            return;
        }
        const user = await authService.getMe(userId);
        res.status(200).json(user);
    } catch (error) {
        if(error instanceof AppError){
            res.status(error.statusCode).json({message: error.message});
            return;
        }

        console.error(error);
        res.status(500).json({message: "Failed to retrieve user"});
    }
}