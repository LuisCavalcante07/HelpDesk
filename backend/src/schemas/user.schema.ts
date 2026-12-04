import {z} from "zod"

export const createUserSchema = z.object({
    name: z.string().trim().min(3, "Name must have at least 3 characters").max(100, "Name must have at most 100 characters"),
    email: z.string().max(255).toLowerCase().trim().pipe(z.email("Invalid email address")),
    password: z.string().min(8, "Password must have at least 8 characters").refine((value) => Buffer.byteLength(value, "utf-8") <= 72, "Password must not exceed 72 bytes")
})