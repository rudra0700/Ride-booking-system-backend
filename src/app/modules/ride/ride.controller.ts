/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { RideServices } from "./ride.services";
import { JwtPayload } from "jsonwebtoken";

const createRide = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const rideRequest = await RideServices.createRide(req.body, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Ride requested successfully",
      data: rideRequest,
    });
  }
);

const cancelRide = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    const decodedToken = req.user as JwtPayload;
    const cancelledRequest = await RideServices.cancelRide(id, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Ride cancelled successfully",
      data: cancelledRequest,
    });
  }
);

const getRideHistory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const rideHistory = await RideServices.getRideHistory(decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "All your rides retrieved successfully",
      data: rideHistory,
    });
  }
);

const getRideDetails = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    const decodedToken = req.user as JwtPayload;
    const rideHistory = await RideServices.getRideDetails(id, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "A single ride retrieved successfully",
      data: rideHistory,
    });
  }
);

export const RideController = {
    createRide,
    cancelRide,
    getRideHistory,
    getRideDetails
}