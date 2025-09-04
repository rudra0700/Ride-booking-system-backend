import { Types } from "mongoose";

export interface StatusLog {
  status: string;
  timestamp: Date;
}
export interface IRide {
  rider: Types.ObjectId;
  driver?: Types.ObjectId;
  pickup: string;
  destination: string;
  status: 'requested' | 'accepted' | 'picked_up' | 'in_transit' | 'completed' | 'canceled';
  statusLogs: StatusLog[];
  fare: number;
}

