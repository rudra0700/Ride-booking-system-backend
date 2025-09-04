import bcryptjs from "bcryptjs";
import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../../config/env";
import AppError from "../../errorHelper/AppError";
import { createNewAccessTokenUsingRefreshToken } from "../../utils/userTokens";
import { User } from "../user/user.model";

const getAccessToken = async (refreshToken : string) => {
 const newAccessToken = await createNewAccessTokenUsingRefreshToken(refreshToken)
  return {
    accessToken : newAccessToken
  };

};

const changePassword = async (oldPassword: string, newDesiredPassword: string, decodedToken : JwtPayload) => {
  
  const user = await User.findById(decodedToken.userId);
 
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const isOldPasswordMatch = await bcryptjs.compare(oldPassword, user!.password as string);
  if(!isOldPasswordMatch){
    throw new AppError(403, "Previous password doesnot match")
  }

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  user!.password = await bcryptjs.hash(newDesiredPassword,Number(envVars.BCRYPT_SALT_ROUND));
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  await user!.save();
   
};

export const AuthServices = {
    getAccessToken,
    changePassword
}