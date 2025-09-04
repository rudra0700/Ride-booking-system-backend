import z from "zod";
import { PaymentMethod, Role } from "./user.interfaces";

export const createZodUserSchema = z
  .object({
    name: z
      .string({ message: "Name is required" })
      .min(2, { message: "Name must be at least 2 char long" })
      .max(50, { message: "Name cannot be exceed 50 characters" }),
    email: z
      .string({ message: "Email must be string" })
      .email({ message: "Invalid email address format" })
      .min(5, { message: "Email must be at least 5 characters long" })
      .max(100, { message: "Email cannot exceed 100 characters" }),
    password: z
      .string({ message: "Password must be string" })
      .min(8, { message: "Pasword must be at least 8 charcters long" })
      .regex(/^(?=.*[A-Z])/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/^(?=.*[!@#$%^&*])/, {
        message: "Password must contain at least one special character",
      })
      .regex(/^(?=.*\d)/, {
        message: "Password must contain at least one number",
      }),

    role: z.enum(["rider", "driver"]).default("rider"),
    riderProfile: z
      .object({
        preferredPaymentMethod: z
          .enum([PaymentMethod.cash, PaymentMethod.card, PaymentMethod.wallet])
          .default(PaymentMethod.cash),
        rideHistory: z.array(z.string()).optional(),
      })
      .optional(),

    driverProfile: z
      .object({
        licenseNumber: z.string().min(1, "License number is required"),
        vehicleType: z.string().min(1, "Vehicle type is required"),
        vehicleNumber: z.string().min(1, "Vehicle number is required"),
        rating: z.number().min(0).max(5).default(5),
        completedRides: z.number().min(0).default(0),
      })
      .optional(),
    phone: z
      .string({ message: "Address must be string" })
      .regex(/^(?:\+8801\d{9}|01\d{9})$/, {
        message: "Phone number must be for bangladesh. Format : +8801XXXXXXX",
      })
      .optional(),
    address: z
      .string({ message: "Address must be string" })
      .max(200, { message: "Address cannot exceel 200 characters" })
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role === "driver" && !data.driverProfile) {
      ctx.addIssue({
        path: ["driverProfile"],
        message: "Driver Profile is required for role driver",
        code: "custom",
      });
    }
  });

export const updateUserZodSchema = z.object({
  name: z
    .string({ message: "Name must be string" })
    .min(2, { message: "Name must be at least 2 char long" })
    .max(50, { message: "Name cannot be exceed 50 characters" })
    .optional(),
  phone: z
    .string({ message: "Address must be string" })
    .regex(/^(?:\+8801\d{9}|01\d{9})$/, {
      message: "Phone number must be for bangladesh. Format : +8801XXXXXXX",
    })
    .optional(),
  role: z.enum(Object.values(Role) as [string]).optional(),
  isDeleted: z
    .boolean({ message: "isDeleted must be true or false" })
    .optional(),
  isApproved: z
    .boolean({ message: "isApproved must be true or false" })
    .optional(),
  isVerified: z
    .boolean({ message: "isVerified must be true or false" })
    .optional(),
  isAvailability: z
    .boolean({ message: "isAvailability must be true or false" })
    .optional(),
  isBlocked: z
    .boolean({ message: "isDeleted must be true or false" })
    .optional(),
  address: z
    .string({ message: "Address must be string" })
    .max(200, { message: "Address cannot exceel 200 characters" })
    .optional(),
});
