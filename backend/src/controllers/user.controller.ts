import type { Response, Request } from "express";
import * as userService from "../services/user.service.js";
import { createUserSchema } from "../schemas/user.schema.js";
import AppError from "../utils/app-error.js";

export async function register(req: Request, res: Response) {
    try {
        const result = createUserSchema.safeParse(req.body);

        if(!result.success){
            res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues
            });
            return
        }

        const registeredUser = await userService.registerUser(result.data);
        res.status(201).json(registeredUser);
    } catch (error) {
        if(error instanceof AppError){
            res.status(error.statusCode).json({
                message:  error.message
            });
            return;
        }

            console.error(error);

        res.status(500).json({
            message: "Failed to register user"
        });
    }
}