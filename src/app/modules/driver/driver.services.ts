import { JwtPayload } from "jsonwebtoken";
import AppError from "../../errorHelper/AppError";
import { User } from "../user/user.model";
import { Ride } from "../ride/ride.model";

export const updateDriverStatus = async (
  isOnline: boolean,
  decodedToken: JwtPayload
) => {
  const driver = await User.findById(decodedToken.userId);
  if (!driver) {
    throw new AppError(404, "Driver not found");
  }

  if (!driver.driverProfile) {
    throw new AppError(400, "Driver profile not found");
  }

  driver.driverProfile.isAvailability = isOnline;
  await driver.save();
  return driver;
};

export const getNearbyRides = async (
  address: string,
  decodedToken: JwtPayload
) => {
  const driver = await User.findById(decodedToken.userId);
  if (!driver) {
    throw new AppError(404, "Driver not found");
  }

  if (!address || typeof address !== "string") {
    throw new AppError(404, "Address not found");
  }

  const matchedRides = await Ride.find({status: "requested", pickup: {$regex: address, $options: "i"}});
  return matchedRides
};


export const acceptRide = async (
  rideId: string,
  decodedToken: JwtPayload
) => {
  const allowedDriver = await User.findById(decodedToken.userId);
  if(!allowedDriver?.isApproved){
    throw new AppError(403, "You are not approved yet. Wait for your approval")
  }else if(allowedDriver.isDeleted){
    throw new AppError(403, "Your Account has been deleted")
  }else if(!allowedDriver.driverProfile?.isAvailability){
    throw new AppError(403, "Your are in offline")
  }else if(allowedDriver.isBlocked){
    throw new AppError(403, "Your account has been blocked")
  }
 
  const ride = await Ride.findById(rideId);
  if (!ride) throw new AppError(404, "Ride not found");
  if (ride.status !== "requested") throw new AppError(400, "Ride is no longer available");

 ride.driver = decodedToken.userId;
 ride.status = "accepted"
 await ride.save();
 return ride
};

export const updateRideStatus = async (
  rideId: string,
  status: "requested" | "accepted" | "picked_up" | "in_transit" | "completed" | "canceled",
  decodedToken: JwtPayload
) => {
  const validStatuses = ["picked_up", "in_transit", "completed"];
  if (!validStatuses.includes(status)) throw new AppError(400, "Invalid status update");

  const ride = await Ride.findById(rideId);
  if (!ride) throw new AppError(404, "Ride not found");
  if (ride.driver?.toString() !== decodedToken.userId.toString()) throw new AppError(403, "Unauthorized action");

 ride.status = status;

 ride.statusLogs.push({
  status,
  timestamp: new Date()
 })
 await ride.save();
 return ride
};

export const getEarnings = async (
  decodedToken: JwtPayload
) => {
  const completedRides = await Ride.find({driver: decodedToken.userId, status: "completed"})
  const totalEarnings = completedRides.reduce((sum, ride) => sum + (ride.fare || 0), 0);
  return { totalEarnings, completedRides };

};

export const getRideHistory = async (
  decodedToken: JwtPayload
) => {
    const rides = await Ride.find({ driver: decodedToken.userId }).sort({ createdAt: -1 });
    return rides;

};

export const DriverServices = {
  updateDriverStatus,
  getNearbyRides,
  acceptRide, 
  updateRideStatus,
  getEarnings, 
  getRideHistory
};
