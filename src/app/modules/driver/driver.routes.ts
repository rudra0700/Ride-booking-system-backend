import { Router } from "express";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interfaces";
import { DriverController } from "./driver.controller";

const router = Router()

router.patch("/status", checkAuth(Role.driver), DriverController.updateDriverStatus);
router.get("/rides/nearby", checkAuth(Role.driver), DriverController.getNearbyRides);
router.get("/earnings", checkAuth(Role.driver), DriverController.getEarnings);
router.get("/ridesHistory", checkAuth(Role.driver), DriverController.getRideHistory);
router.patch("/rides/:id/accept", checkAuth(Role.driver), DriverController.acceptRide);
router.patch("/rides/:id/status", checkAuth(Role.driver), DriverController.updateRideStatus);

export const DriverRoutes = router;