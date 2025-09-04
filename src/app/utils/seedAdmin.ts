import { envVars } from "../config/env";
import { IAuthProvider, IUser, Role } from "../modules/user/user.interfaces";
import { User } from "../modules/user/user.model";
import bcryptjs from "bcryptjs";

export const seedAdmin = async () => {
  try {
    const isAdminExist = await User.findOne({
      email: envVars.SUPER_ADMIN_EMAIL,
    });
    if (isAdminExist) {
      console.log("Admin is already exist");
      return;
    }

    const hashedPassword = await bcryptjs.hash(
      envVars.SUPER_ADMIN_PASSWORD,
      Number(envVars.BCRYPT_SALT_ROUND)
    );
    const authProvider: IAuthProvider = {
      provider: "credentials",
      providerId: envVars.SUPER_ADMIN_EMAIL,
    };

    const payload: IUser = {
      name: "admin",
      role: Role.admin,
      email: envVars.SUPER_ADMIN_EMAIL,
      password: hashedPassword,
      isVerified: true,
      isApproved: true,
      auths: [authProvider],
    };

        const admin = await User.create(payload);
        console.log("super admin created successfully");
        console.log(admin);
  } catch (error) {
    console.log(error);
  }
};
