import type {UserResponseDTO, CreateUserDTO} from "./user.types.js"

export type LoginDTO = Pick<CreateUserDTO, "email" | "password">;

export interface LoginResponseDTO{
    token: string,
    user: UserResponseDTO
}