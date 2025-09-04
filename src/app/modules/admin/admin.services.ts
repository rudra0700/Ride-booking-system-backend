/* eslint-disable @typescript-eslint/no-dynamic-delete */
import AppError from "../../errorHelper/AppError";
import { Ride } from "../ride/ride.model";
import { User } from "../user/user.model";

const getAllUser = async () => {
  const user = await User.find({});
  const totalUser = await User.countDocuments();

  return {
    data: user,
    meta: {
      total: totalUser,
    },
  };
};

const getAllDrivers = async () => {
  const allDrivers = await User.find({role : "driver"});
    return allDrivers
};

const approveDriver = async (driverId: string) => {
  const driver = await User.findById(driverId);
  if (!driver) throw new AppError(404, "Driver not found");
  if (driver.role !== "driver") throw new AppError(400, "User is not a driver");

  driver.isApproved = true;
  await driver.save();
  return driver;
};

const suspendDriver = async (driverId: string) => {
  const driver = await User.findById(driverId);
  if (!driver) throw new AppError(404, "Driver not found");
  if (driver.role !== "driver") throw new AppError(400, "User is not a driver");

  driver.isApproved = false;
  await driver.save();
  return driver;
};

const toggleBlockUser = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  user.isBlocked = !user.isBlocked;
  await user.save();
  return user;
};

const getAllRides = async (query: Record<string, string>) => {
  const filter = query;
  const searchTerm = query.searchTerm || "";
  const sort = query.sort || "-createdAt";
  const  fields = query.fields?.split(",").join(" ") || "";
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;


  const rideSearchableField = ["pickup", "destination", "status"];
  const excludeField = ["searchTerm", "sort", "fields", "page", "limit"];
  
  for(const field of excludeField){
     delete filter[field];
   }
   const searchQuery =  {
     $or : rideSearchableField.map((field) => ({[field] : {$regex : searchTerm, $options: "i"}}))
   }

   const totalRide = await Ride.countDocuments();
   const totalPage = Math.ceil(totalRide / limit);
   
   const meta = {
    page: page,
    limit: limit,
    total : totalRide,
    totalPage: totalPage
   }
  const rides =  await Ride.find(searchQuery).find(filter).sort(sort).select(fields).skip(skip).limit(limit)
    // .populate("rider", "name email")
    // .populate("driver", "name email");

    return {
      data : rides,
      meta : meta
    }
};

const getReports = async () => {
   const totalUsers = await User.countDocuments();
  const totalDrivers = await User.countDocuments({ role: "driver" });
  const totalRiders = await User.countDocuments({ role: "rider" });
  const totalRides = await Ride.countDocuments();
  const completedRides = await Ride.countDocuments({ status: "completed" });

  return {
    totalUsers,
    totalDrivers,
    totalRiders,
    totalRides,
    completedRides,
  };
};

export const AdminServices = {
  getAllUser,
  approveDriver,
  suspendDriver,
  toggleBlockUser,
  getAllRides,
  getReports,
  getAllDrivers
};
