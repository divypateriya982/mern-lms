import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateToken = (payload, expiry) => {
    return jwt.sign(payload, config.JWT_SECRET, { expiresIn: `${expiry}d` });
}