import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";
import { IUser } from "../modules/user/user.interfaces";
import { generateToken, verifyToken } from "./jwt";
import { User } from "../modules/user/user.model";
import AppError from "../errorHelper/AppError";

export const createUserTokens = (user: Partial<IUser>) => {
      const jwtPayload = {
        userId : user._id,
        email: user.email,
        role: user.role
     }

  const accessToken = generateToken(jwtPayload, envVars.ACCESS_TOKEN_SECRET, envVars.ACCESS_TOKEN_EXPIRES);
  const refreshToken = generateToken(jwtPayload, envVars.REFRESH_TOKEN_SECRET, envVars.REFRESH_TOKEN_EXPIRES);

  return {
    accessToken,
    refreshToken
  }
}

export const createNewAccessTokenUsingRefreshToken = async (refreshToken: string) => {
    const verifiedRefreshToken = verifyToken(refreshToken, envVars.REFRESH_TOKEN_SECRET) as JwtPayload;

  const isUserExist = await User.findOne({ email : verifiedRefreshToken.email});

  if (!isUserExist) {
    throw new AppError(404, "User is not found");
  }
  
  
  if (isUserExist.isDeleted) {
    throw new AppError(403, `User is deleted`);
  }
  
  if (isUserExist.isBlocked) {
    throw new AppError(403, `User is blocked`);
  }

   const jwtPayload = {
        userId : isUserExist._id,
        email: isUserExist.email,
        role: isUserExist.role
     }

  const accessToken = generateToken(jwtPayload, envVars.ACCESS_TOKEN_SECRET, envVars.ACCESS_TOKEN_EXPIRES);
  return accessToken;
}