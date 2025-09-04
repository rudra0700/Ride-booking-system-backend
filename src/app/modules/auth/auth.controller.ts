/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync"
import { sendResponse } from "../../utils/sendResponse";
import { AuthServices } from "./auth.services";
import AppError from "../../errorHelper/AppError";
import { setAuthCookie } from "../../utils/setCookie";
import { JwtPayload } from "jsonwebtoken";
import { createUserTokens } from "../../utils/userTokens";
import { envVars } from "../../config/env";
import passport from "passport";

const cridentialLogin = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {

   passport.authenticate("local", async (err: any, user: any, info: any) => {
        if(err){
         return next(new AppError(401, err))
       }

     if(!user){
      return next(new AppError(401, info.message))
     }
       const userTokens = await createUserTokens(user);
      
    setAuthCookie(res, userTokens);

    // delete user.toObject().password;

    const {password : stashPassword, ...rest} = user.toObject();
     setAuthCookie(res, userTokens)
     sendResponse(res, {
       statusCode: 201,
       success: true,
       message: "User logged in successfully",
       data: {
        accessToken : userTokens.accessToken,
        refreshToken: userTokens.refreshToken,
        rest
      },
     });
   })(req, res, next)
   
  }
);

const getNewAccessToken = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const refreshToken = req.cookies.refreshToken;
  
    if(!refreshToken){
      throw new AppError(404, "Refresh token has not received from cookies")
    }
   
const tokenInfo = await AuthServices.getAccessToken(refreshToken as string);
setAuthCookie(res, tokenInfo);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User logged in successfully",
      data: tokenInfo
    });
  }
);

const logout = catchAsync( async (req: Request, res: Response, next: NextFunction) => {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure:false,
      sameSite: "lax"
    }) 
    
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure:false,
      sameSite: "lax"
    })

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User logged out successfully",
      data: null,
    });
  }
);

const changePassword = catchAsync( async (req: Request, res: Response, next: NextFunction) => {
     const decodedToken = req.user;
     const oldPassword = req.body.oldPassword;
     const newDesiredPassword = req.body.newDesiredPassword;

    await AuthServices.changePassword(oldPassword, newDesiredPassword, decodedToken as JwtPayload);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Password changed successfully",
      data: null,
    });
  }
);

const googleCallbackController = catchAsync( async (req: Request, res: Response, next: NextFunction) => {
        let redirectTo = req.query.state ? req.query.state as string : "";
        if(redirectTo.startsWith("/")){
          redirectTo = redirectTo.slice(1)
        }
      const user = req.user
     if(!user){
      throw new AppError(404, "User not found")
     }
     const tokenInfo = createUserTokens(user);
     setAuthCookie(res, tokenInfo)

     res.redirect(`${envVars.FRONTEND_URL}/${redirectTo}`)
  }
);




export const AuthController = {
    cridentialLogin,
    getNewAccessToken,
    logout,
    changePassword,
    googleCallbackController
}
