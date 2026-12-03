import type { Request, Response } from "express";
import * as categoryService from "../services/category.service.js"

export async function getCategories(req: Request, res: Response){
    try{
        const categories = await categoryService.getAllCategories();
        res.status(200).json(categories);
    }catch(error){
        console.log(error)
        res.status(500).json({message: 'Failed to retrieve categories'});
    }
}