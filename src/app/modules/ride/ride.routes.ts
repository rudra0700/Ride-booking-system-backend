import { Router } from "express";
import { RideController } from "./ride.controller";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interfaces";
import { validateRequest } from "../../middlewares/validateRequest";
import { createRideZodSchema } from "./ride.validation";


const router = Router();

router.post("/request", checkAuth(Role.rider), validateRequest(createRideZodSchema), RideController.createRide);
router.get("/history", checkAuth(Role.rider), RideController.getRideHistory);
router.get("/:id", checkAuth(Role.rider), RideController.getRideDetails);
router.patch("/:id/cancel", checkAuth(Role.rider), RideController.cancelRide);

export const RideRoutes = router;