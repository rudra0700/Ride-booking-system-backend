import { Router } from "express";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interfaces";
import { AdminController } from "./admin.controller";

const router = Router();

router.get("/allUsers", checkAuth(Role.admin), AdminController.getAllUser);
router.get("/rides", checkAuth(Role.admin),  AdminController.getAllRides);
router.get("/allDrivers", checkAuth(Role.admin),  AdminController.getAllDrivers);
router.get("/reports", checkAuth(Role.admin), AdminController.getReports);
router.patch("/drivers/approve/:id", checkAuth(Role.admin), AdminController.approveDriver);
router.patch("/drivers/suspend/:id",checkAuth(Role.admin), AdminController.suspendDriver);
router.patch("/users/block/:id", checkAuth(Role.admin), AdminController.toggleBlockUser);

export const AdminRoutes = router;