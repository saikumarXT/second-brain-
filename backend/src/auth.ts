import type { NextFunction ,Response,Request} from "express";
import jwt from "jsonwebtoken";
import { jwt_secretKey } from "./config.js";

export const userMiddleware=(req:Request ,res:Response ,
    next:NextFunction)=>{
   const header=req.headers["authorization"];
    const decoded=jwt.verify(header as string,jwt_secretKey);
    if(decoded){
        //@ts-ignore
        req.userId=decoded.id;
        next();
    }
    else{
        res.status(403).json({
            message:"You are not logged in"
        })
    }
}