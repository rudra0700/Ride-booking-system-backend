import bcryptjs from "bcryptjs";
import { IAuthProvider, IUser, Role } from "./user.interfaces";
import { User } from "./user.model";
import { envVars } from "../../config/env";
import AppError from "../../errorHelper/AppError";
import { JwtPayload } from "jsonwebtoken";

const createUser = async (payload: Partial<IUser>) => {
  const { email, password,  ...rest } = payload;
  const isUserExist = await User.findOne({email});
  if(isUserExist){
    throw new AppError(400, "User already exist")
  }

  const hashedPassword = await bcryptjs.hash(password as string, Number(envVars.BCRYPT_SALT_ROUND));
  const authProvider : IAuthProvider= {provider: "credentials", providerId: email as string}
  const user = await User.create({ email, password: hashedPassword, auths: [authProvider], ...rest });

  return user;
};

const updateUser = async (userId: string , payload: Partial<IUser>, decodedToken: JwtPayload) => {
  if(decodedToken.role === Role.rider || decodedToken.role === Role.driver){
    if(userId !== decodedToken.userId){
      throw new AppError(400, "You are not authorized")
    }
  }
  const isUserExist = await User.findById(userId);

  if(!isUserExist){
    throw new AppError(404, "User not found");
  }

  if(payload.role){
    if(decodedToken.role === Role.rider || decodedToken.role === Role.driver){
      throw new AppError(401, "You are not authorized")
    }
  }

  if(payload.isVerified || payload.isDeleted || payload.isApproved || payload.isBlocked){
     if(decodedToken.role === Role.rider || decodedToken.role === Role.driver){
      throw new AppError(401, "You are not authorized")
    }
  }

  const newUpdateUser = await User.findByIdAndUpdate(userId, payload, {new: true, runValidators: true});
  return newUpdateUser;
}

const getMe = async (userId: string) => {
    const user = await User.findById(userId).select("-password");
    return {
        data: user
    }
};



export const UserServices = {
    createUser,
    updateUser,
    getMe
}
