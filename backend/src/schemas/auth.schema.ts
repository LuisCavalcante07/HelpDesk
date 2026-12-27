import {z} from "zod";

export const loginSchema= z.object({
    email: z.string().trim().toLowerCase().max(255).pipe(z.email("Invalid email address")),
    password: z.string().nonempty("Password is require").refine((value) => Buffer.byteLength(value, "utf-8") <= 72, "Password must not exceed 72 bytes")
})