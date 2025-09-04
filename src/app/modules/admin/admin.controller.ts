/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AdminServices } from "./admin.services";
import { JwtPayload } from "jsonwebtoken";

const getAllUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const users = await AdminServices.getAllUser();
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "All users retrieved successfully",
      data: users.data,
      meta: users.meta
    });
  }
);

const getAllDrivers = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const allDrivers = await AdminServices.getAllDrivers();
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "All drivers retrieved successfully",
      data: allDrivers
    });
  }
);

const approveDriver = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    const approvedDriver = await AdminServices.approveDriver(id);
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Approved driver successfully",
      data: approvedDriver
    });
  }
);

const suspendDriver = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    const suspendedDriver = await AdminServices.suspendDriver(id);
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Approved driver successfully",
      data: suspendedDriver
    });
  }
);

const toggleBlockUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    const userToggle = await AdminServices.toggleBlockUser(id);
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Approved driver successfully",
      data: userToggle
    });
  }
);

const getAllRides = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const query = req.query;
    const userToggle = await AdminServices.getAllRides(query as Record<string, string>);
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Get all rides successfully",
      data: userToggle
    });
  }
);

const getReports = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const userToggle = await AdminServices.getReports();
    
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Get all rides successfully",
      data: userToggle
    });
  }
);

export const AdminController = {
    getAllUser,
    approveDriver,
    suspendDriver,
    toggleBlockUser,
    getAllRides,
    getReports,
    getAllDrivers
}