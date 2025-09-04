import { model, Schema } from "mongoose";
import {
  DriverProfile,
  // IsActive,
  IUser,
  PaymentMethod,
  Role,
} from "./user.interfaces";
import AppError from "../../errorHelper/AppError";

const authProviderSchema = new Schema(
  {
    provider: { type: String, required: true },
    providerId: { type: String, required: true },
  },
  {
    versionKey: false,
    _id: false,
  }
);

const driverProfileSchema = new Schema<DriverProfile>(
  {
    licenseNumber: { type: String, required: true },
    vehicleType: { type: String, required: true },
    vehicleNumber: { type: String, required: true },
    rating: { type: Number, default: 5 },
    completedRides: { type: Number, default: 0 },
    isAvailability: { type: Boolean, default: true },
  },
  { _id: false }
);

const riderProfileSchema = new Schema(
  {
    preferredPaymentMethod: {
      type: String,
      enum: Object.values(PaymentMethod),
      default: "cash",
    },
    rideHistory: [{ type: Schema.Types.ObjectId, ref: "Ride" }],
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    phone: { type: String },
    picture: { type: String },
    address: { type: String },
    isDeleted: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    isApproved: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    role: { type: String, enum: Object.values(Role), default: Role.rider },
    auths: [authProviderSchema],
    driverProfile: { type: driverProfileSchema },
    riderProfile: { type: riderProfileSchema },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

userSchema.pre("save", function (next) {
  if (this.role === "driver" && !this.driverProfile) {
    return next(
      new AppError(403, "Driver profile is required for role driver.")
    );
  }
  // if (this.role === "rider" && !this.riderProfile) {
  //   return next(new AppError(403, "Rider Profile is required for role rider"));
  // }
  next();
});

export const User = model<IUser>("User", userSchema);
