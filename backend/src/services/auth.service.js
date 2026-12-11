import AppError from "../errors/AppError.js";
import userModel from "../models/user.model.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { generateToken } from "../utils/token.js";

export const userSignUp = async (body) => {
    const { name, description, email, password, role, photoUrl } = body;

    const existUser = await userModel.findOne({ email });
    if (existUser) {
        throw new AppError(409, "User already exist")
    }

    const hashedPassword = await hashPassword(password);

    const user = await userModel.create({
        name, description, email, password: hashedPassword, role, photoUrl
    });

    const token = generateToken({
        userId: user._id
    }, 7);

    return {
        user: {
            userId: user._id,
            name: user.name,
            email: user.email,
        },
        token
    };
}

export const userSignIn = async (body) => {
    const { email, password } = body;

    const user = await userModel.findOne({ email });
    if (!user) {
        throw new AppError(404, "User not found");
    }

    const checkPassword = await comparePassword(password, user.password);
    if (!checkPassword) {
        throw new AppError(401, "Invalid email or password");
    }

    const token = generateToken({ userId: user._id }, 7);

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        },
        token
    }

}