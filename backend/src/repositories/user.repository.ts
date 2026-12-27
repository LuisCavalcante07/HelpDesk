import pool from "../config/database.js";
import type { CreateUserData, User } from "../types/user.types.js";
import AppError from "../utils/app-error.js";

export async function findByEmail(email: string):Promise<User | null>{
    const result = await pool.query<User>(
        `SELECT * FROM users WHERE email = $1`, [email]
    );

    return result.rows[0] ?? null;
}

export async function createUser(data:CreateUserData): Promise<User> {
    const result = await pool.query<User>(
        `INSERT INTO users (name, email, password_hash, role) VALUES($1, $2, $3, $4) RETURNING *`, 
        [data.name, data.email, data.password_hash, data.role]
    )

    const user = result.rows[0];
    if(!user){
        throw new Error("Failed to create user");
    }
    return user;
}

export async function findById(id: string):Promise<User | null>{
    const result = await pool.query<User>(
        `SELECT * FROM users WHERE id = $1`, [id]
    );

    return result.rows[0] ?? null;
}