/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import express, { NextFunction, Request, Response } from "express";
import { router } from "./app/routes";
import cors from "cors";
import { envVars } from "./app/config/env";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";
import cookieParser from "cookie-parser";
import passport from "passport";
import expressSession from "express-session"
import './app/config/passport'

export const app = express();

app.use(expressSession({
    secret: envVars.EXPRESS_SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))
app.use(passport.initialize());
app.use(passport.session());
app.set("trust proxy", 1);
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cookieParser())
app.use(cors({
     origin: envVars.FRONTEND_URL,
     credentials: true
}))

app.use("/api/v1", router)

app.get("/", (req : Request, res : Response) => {
    res.json({message: "Ride booking backend"})
});

app.use(globalErrorHandler)
app.use(notFound)

