import { Router } from "express";
import { UserController } from "./user.controller";
import { createZodUserSchema, updateUserZodSchema } from "./user.validation";
import { validateRequest } from "../../middlewares/validateRequest";
import { Role } from "./user.interfaces";
import { checkAuth } from "../../middlewares/checkAuth";

const router = Router();


router.post("/register", validateRequest(createZodUserSchema), UserController.createUser);
router.get("/me", checkAuth(...Object.values(Role)), UserController.getMe);
router.patch("/:id", validateRequest(updateUserZodSchema), checkAuth(...Object.values(Role)),UserController.updateUser)

export const UserRoutes = router