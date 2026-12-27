import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";
import {z} from "zod"

const uuidSchema = z.uuid(); 

export function authenticate(req:Request, res: Response, next:  NextFunction):void {
   const authHeader = req.headers.authorization;
   
   if(!authHeader){
    res.status(401).json({message:"Authentication required"});
    return;
   }

   const parts = authHeader.split(" ");
   const [scheme, token] = parts;

   if(parts.length !== 2 || scheme?.toLowerCase() !== "bearer" || !token){
    res.status(401).json({message: "Invalid authorization header"});
    return;
   }

   try {
    const decoded = jwt.verify(token, jwtConfig.secret, {algorithms: ["HS256"]});

    if(typeof decoded === "string" || typeof decoded.exp !== "number"){
        res.status(401).json({message: "Invalid token payload"});
        return;
    }

    const result = uuidSchema.safeParse(decoded.sub);

    if(!result.success){
        res.status(401).json({message: "Invalid token payload"});
        return;
    }

    req.userId = result.data;
   } catch (error) {
    res.status(401).json({message: "Invalid or expired token"});
    return;
   }

   next();
}