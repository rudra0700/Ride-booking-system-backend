import { NextFunction, Request, Response, Router } from "express";
import { AuthController } from "./auth.controller";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interfaces";
import passport from "passport";
import { envVars } from "../../config/env";


const router = Router();

router.post("/login", AuthController.cridentialLogin);
router.post("/refresh-token", AuthController.getNewAccessToken);
router.post("/logout", AuthController.logout);
router.post("/change-password", checkAuth(...Object.values(Role)), AuthController.changePassword);

router.get('/google', async (req: Request, res: Response, next: NextFunction) => {
    const redirect = req.query.redirect || "/";
    passport.authenticate("google", {scope: ["profile", "email"], state: redirect as string})(req,res, next)
});

router.get("/google/callback", passport.authenticate("google", {failureRedirect: `${envVars.FRONTEND_URL}`}), AuthController.googleCallbackController)
export const AuthRoutes = router;