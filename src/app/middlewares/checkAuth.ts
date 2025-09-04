import { NextFunction, Request, Response } from "express";
import AppError from "../errorHelper/AppError";
import { verifyToken } from "../utils/jwt";
import { envVars } from "../config/env";
import { JwtPayload } from "jsonwebtoken";

export const checkAuth = (...authRoles : string[]) =>  async (req: Request, res: Response, next: NextFunction) => {
     try {
         const token = req.headers.authorization;
         if(!token){
           throw new AppError(403, "Token is not received");
         }
      
         const verifiedToken = verifyToken(token, envVars.ACCESS_TOKEN_SECRET) as JwtPayload
         if(!verifiedToken){
          throw new AppError(403, "You are not authorized")
         }

         if(!authRoles.includes(verifiedToken.role)){
            throw new AppError(403, "You are not permitted to this route")
         }

         req.user = verifiedToken
         next()
     } catch (error) {
       next(error) 
     }
}