/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync"
import { sendResponse } from "../../utils/sendResponse";
import { UserServices } from "./user.services";
import { JwtPayload } from "jsonwebtoken";

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await UserServices.createUser(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User created successfully",
      data: user,
    });
  }
);

const updateUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const verifiedToken = req.user
    const payload = req.body;
    const user = await UserServices.updateUser(id, payload, verifiedToken as JwtPayload);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User updated successfully",
      data: user,
    });
  }
);

const getMe = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const result = await UserServices.getMe(decodedToken.userId);
    sendResponse(res, {
        success: true,
        statusCode: 201,
        message: "Your profile Retrieved Successfully",
        data: result.data
    })
})



export const UserController = {
    createUser,
    updateUser, 
    getMe
}