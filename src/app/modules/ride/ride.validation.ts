import z from "zod";

export const createRideZodSchema = z.object({
  pickup: z.string(),
  destination: z.string(),
  rider: z.string().optional(),
  driver: z.string().optional(),
  status: z
    .enum([
      "requested",
      "accepted",
      "picked_up",
      "in_transit",
      "completed",
      "canceled",
    ])
    .default("requested"),
  fare: z.number(),
});
