/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { JwtPayload } from "jsonwebtoken";
import { sendResponse } from "../../utils/sendResponse";
import { DriverServices } from "./driver.services";

const updateDriverStatus = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const {isOnline} = req.body;
    const updateStatus = await DriverServices.updateDriverStatus(isOnline, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Available status update successfully",
      data: updateStatus,
    });
  }
);

const getNearbyRides = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const {address} = req.body;
    const getAllNearByRides = await DriverServices.getNearbyRides(address, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Get all nearby rides",
      data: getAllNearByRides,
    });
  }
);

const acceptRide = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params
    const decodedToken = req.user as JwtPayload;
    const acceptedRide = await DriverServices.acceptRide(id, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Ride accept successfully",
      data: acceptedRide,
    });
  }
);

const updateRideStatus = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params
    const decodedToken = req.user as JwtPayload;
    const {status} = req.body;
    const updateStatus = await DriverServices.updateRideStatus(id, status, decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Ride Status updated successfully",
      data: updateStatus,
    });
  }
);

const getEarnings = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const totalEarnings = await DriverServices.getEarnings(decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Get total earnings successfully",
      data: totalEarnings,
    });
  }
);

const getRideHistory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const decodedToken = req.user as JwtPayload;
    const totalEarnings = await DriverServices.getRideHistory(decodedToken);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Driver ride history retrieved successfully",
      data: totalEarnings,
    });
  }
);

export const DriverController = {
    updateDriverStatus,
    getNearbyRides, 
    acceptRide, 
    updateRideStatus,
    getEarnings, 
    getRideHistory
}