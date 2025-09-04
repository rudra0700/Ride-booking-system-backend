import { Types } from "mongoose";

export enum Role {
  admin = "admin",
  rider = "rider",
  driver = "driver",
}

// export enum IsActive {
//   ACTIVE = "ACTIVE",
//   INACTIVE = "INACTIVE",
//   BLOCKED = "BLOCKED",
// }

export enum PaymentMethod {
  cash = "cash",
  card = "card",
  wallet = "wallet",
}

export interface IAuthProvider {
  provider: "google" | "credentials";
  providerId: string;
}

export interface DriverProfile {
  licenseNumber: string;
  vehicleType: string;
  vehicleNumber: string;
  rating: number;
  completedRides: number;
  isAvailability: boolean;
}

export interface RiderProfile {
  preferredPaymentMethod: PaymentMethod;
  rideHistory: Types.ObjectId[];
}

export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  role: Role;
  phone?: string;
  picture?: string;
  address?: string;
  auths?: IAuthProvider[];
  // isActive?: IsActive;
  isApproved?: boolean;
  isDeleted?: boolean;
  isVerified?: boolean;
  isBlocked?: boolean;
  driverProfile?: DriverProfile;
  riderProfile?: RiderProfile;
}
