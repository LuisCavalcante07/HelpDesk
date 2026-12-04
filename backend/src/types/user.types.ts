export type UserRole = "EMPLOYEE" | "TECHNICIAN" | "ADMIN"

export interface User {
    id: string,
    name: string,
    email: string,
    password_hash: string,
    role: UserRole,
    created_at: Date,
    updated_at: Date
}

export interface CreateUserDTO{
    name: string,
    email: string,
    password: string
}

export type CreateUserData = Pick<User,"name" | "email" | "password_hash" | "role">

export type UserResponseDTO = Omit<User, "password_hash" | "updated_at">