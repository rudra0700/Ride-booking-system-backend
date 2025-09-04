import { model, Schema } from "mongoose";
import { IRide } from "./ride.interfaces";

const statusLogsSchema = new Schema({
  status: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, {_id : false});

const rideSchema = new Schema<IRide>(
  {
    rider: { type: Schema.Types.ObjectId, ref: "User" },
    driver: { type: Schema.Types.ObjectId, ref: "User" },
    pickup: { type: String, required: true },
    destination: { type: String, required: true },
    status: {
      type: String,
      enum: [
        "requested",
        "accepted",
        "picked_up",
        "in_transit",
        "completed",
        "canceled",
      ],
      default: "requested",
    },
    statusLogs: [statusLogsSchema],
    fare: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Ride = model<IRide>("Ride", rideSchema);
