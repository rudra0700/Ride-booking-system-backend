/* eslint-disable @typescript-eslint/no-explicit-any */
import passport from "passport";
import {
  Strategy as GoogleStrategy,
  Profile,
  VerifyCallback,
} from "passport-google-oauth20";
import { Strategy as LocalStratagy } from "passport-local";
import { envVars } from "./env";
import { User } from "../modules/user/user.model";
import { Role } from "../modules/user/user.interfaces";
import bcryptjs from "bcryptjs";

passport.use(
  new LocalStratagy(
    {
      usernameField: "email",
      passwordField: "password",
    },
    async (email: string, password: string, done : any) => {
      try {
        const isUserExist = await User.findOne({ email });

        if (!isUserExist) {
          return done(null, false, { message: "User not found" });
        }

        // if (
        //   isUserExist.isActive === IsActive.BLOCKED ||
        //   isUserExist.isActive === IsActive.INACTIVE
        // ) {
        //   return done(`User is ${isUserExist.isActive}`);
        // }

        // if (isUserExist.isDeleted) {
        //   return done(`User is deleted`);
        // }

        // if (!isUserExist.isVerified) {
        //   return done(`User is not verified`);
        // }

        // if(!isUserExist){
        //     return done("User does not exist")
        // }

        const isGoogleAuthenticated = isUserExist.auths?.some(
          (providerObjects) => providerObjects.provider === "google"
        );
        
        if (isGoogleAuthenticated && !isUserExist.password) {
          return done(null, false, {
            message:
              "You have authenticated through google. If you want to login using credential, login with google at first, then set a password for your gmail. Then you can login with email and password",
          });
        }

        const isPasswordCorrect = await bcryptjs.compare(
          password as string,
          isUserExist.password as string
        );
        if (!isPasswordCorrect) {
          return done(null, false, { message: "Password does not match" });
        }

        return done(null, isUserExist);
      } catch (error) {
        done(error);
      }
    }
  )
);
passport.use(
  new GoogleStrategy(
    {
      clientID: envVars.GOOGLE_CLIENT_ID,
      clientSecret: envVars.GOOGLE_CLIENT_SECRET,
      callbackURL: envVars.GOOGLE_CALLBACK_URL,
    },
    async (
      accessToken: string,
      refreshToken: string,
      profile: Profile,
      done: VerifyCallback
    ) => {
      try {
        const email = profile.emails?.[0].value;
        if (!email) {
          return done(null, false, { message: "Email not found" });
        }

        let user = await User.findOne({ email });
        if (!user) {
          user = await User.create({
            email,
            name: profile.displayName,
            picture: profile.photos?.[0].value,
            role: Role.rider,
            isVerified: true,
            auths: [
              {
                provider: "google",
                providerId: profile.id,
              },
            ],
          });
        }
        console.log("DEBUG STRATEGY: user is valid, allowing login");
        return done(null, user);
      } catch (error) {
        console.log("Google strategy error");
        return done(error);
      }
    }
  )
);

passport.serializeUser((user: any, done: (err: any, id?: unknown) => void) => {
  done(null, user._id);
});

passport.deserializeUser(async (id: string, done: any) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    console.log(error);
    done(error);
  }
});