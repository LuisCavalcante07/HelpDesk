import bcrypt from "bcrypt"
import * as userRepository from "../repositories/user.repository.js"
import type { CreateUserDTO, UserResponseDTO } from "../types/user.types.js"
import AppError from "../utils/app-error.js"
import { DatabaseError } from "pg"

export async function registerUser(data:CreateUserDTO): Promise<UserResponseDTO>{
    const existingUser = await userRepository.findByEmail(data.email);
    if(existingUser !== null){
        throw new AppError("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    try {
        const user = await userRepository.createUser({
            name: data.name,
            email: data.email,
            password_hash:passwordHash,
            role: "EMPLOYEE"
        });
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            created_at: user.created_at
        }
    } catch (error) {
        if(error instanceof DatabaseError && error.code === "23505" && error.constraint === "users_email_key"){
            throw new AppError("Email already registered", 409);
        }        
        throw error;
    }




}