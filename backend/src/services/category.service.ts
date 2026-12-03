import * as categoryRepository from "../repositories/category.repository.js"
import type { Category } from "../types/category.types.js";

export async function getAllCategories(): Promise<Category[]>{
    return categoryRepository.findAll();
}