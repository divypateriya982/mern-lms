import userModel from "../models/user.model.js";
import AppError from "../errors/AppError.js";

export const userGetMe = async (userId) => {
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
        throw new AppError(401, "Unauthorized");
    }

    return user;
}