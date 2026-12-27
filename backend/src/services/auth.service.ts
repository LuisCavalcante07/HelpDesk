import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import * as userRepository from "../repositories/user.repository.js"
import type { LoginDTO, LoginResponseDTO } from "../types/auth.types.js"
import AppError from "../utils/app-error.js"
import jwtConfig from "../config/jwt.js"
import type { UserResponseDTO } from "../types/user.types.js"

export async function login(data: LoginDTO): Promise<LoginResponseDTO>{
    const existingUser = await userRepository.findByEmail(data.email);

    if(existingUser === null){
        throw new AppError("Invalid credentials", 401);
    }

    const isPasswordValid = await bcrypt.compare(data.password, existingUser.password_hash);

    if(!isPasswordValid){
        throw new AppError("Invalid credentials", 401)
    }

    const token = jwt.sign(
        { sub: existingUser.id },
        jwtConfig.secret,
        {
            algorithm: "HS256",
            expiresIn: jwtConfig.expiresIn
        }
    );

    return {
        token,
        user: {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
            created_at: existingUser.created_at
        }
    };
}

export async function getMe(userId: string):Promise<UserResponseDTO>{
    const existingUser = await userRepository.findById(userId);

    if(existingUser === null){
        throw new AppError("User not found", 401);
    }

    return{
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
        created_at: existingUser.created_at
    }
}