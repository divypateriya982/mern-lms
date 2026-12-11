import config from "../config/config.js";
import { userSignIn, userSignUp } from "../services/auth.service.js";

export const signup = async (req, res) => {
    const {user, token} = await userSignUp(req.body);
    
    res.cookie("token", token, {
        httpOnly: true,
        secure: config.NODE_ENVIRONMENT === "production",
        sameSite: "none", // "strict" when frontend and backend share same registrable domain
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
        message: "Sign up sucessfully",
        user
    });
}

export const signin = async (req, res) => {
    const {user, token} = await userSignIn(req.body);
    
    res.cookie("token", token, {
        httpOnly: true,
        secure: config.NODE_ENVIRONMENT === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
        message: "Sign in successfully",
        user
    });
}

export const signout = async (req, res) => {
    res.clearCookie("token");

    res.status(200).json({
        message: "Sign out successfully"
    })
}