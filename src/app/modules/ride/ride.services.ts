import { JwtPayload } from "jsonwebtoken";
import { User } from "../user/user.model";
import { IRide } from "./ride.interfaces";
import AppError from "../../errorHelper/AppError";
import { Ride } from "./ride.model";

const createRide = async (
  payload: Partial<IRide>,
  decodedToken: JwtPayload
) => {
  const rider = await User.findById(decodedToken.userId);
  if (!rider) {
    throw new AppError(404, "User not found");
  }

  const availableDriver = await User.findOne({
    role: "driver",
    "driverProfile.isAvailability": true,
  });

  const rideStatus = availableDriver ? "requested" : "searching";

  const ride = await Ride.create({
    rider: rider._id,
    status: rideStatus,
    ...payload,
  });

  return {
    ride,
    message: availableDriver
      ? "Ride requested successfully. Driver will accept soon."
      : "No drivers available right now. Please wait while we find a driver.",
  };
};

const cancelRide = async (rideId: string, decodedToken: JwtPayload) => {
  const ride = await Ride.findById(rideId);
  if (!ride) {
    throw new AppError(404, "Ride not found");
  }

  if (ride.rider.toString() !== decodedToken.userId.toString()) {
    throw new AppError(403, "You are not authorized to cancel a ride");
  }

  if (ride.status !== "requested") {
    throw new AppError(403, "Ride cannot be canceled at this stage");
  }

  ride.status = "canceled";
  await ride.save();

  return ride;
};

const getRideHistory = async (decodedToken: JwtPayload) => {
  const rides = await Ride.find({ rider: decodedToken.userId }).sort({
    createdAt: -1,
  });
  return rides;
};

const getRideDetails = async (rideId: string, decodedToken: JwtPayload) => {
  const ride = await Ride.findById(rideId);
  if (!ride) throw new AppError(404, "Ride not found");

  if (ride.rider.toString() !== decodedToken.userId.toString()) {
    throw new AppError(403, "You are not authorized to view this ride");
  }

  return ride;
};

export const RideServices = {
  createRide,
  cancelRide,
  getRideHistory,
  getRideDetails,
};
