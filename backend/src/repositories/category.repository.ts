import pool from "../config/database.js";
import type { Category } from "../types/category.types.js";

export async function findAll(): Promise<Category[]> {
    const result = await pool.query<Category>(
        "SELECT * FROM categories ORDER BY name ASC"
    );
    return result.rows;
}
