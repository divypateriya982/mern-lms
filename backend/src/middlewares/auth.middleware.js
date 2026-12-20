import AppError from "../errors/AppError.js";
import { verifyToken } from "../utils/token.js";

const authMiddleware = (req, res, next) => {
    const token = req.cookies?.token;
    if (!token) {
        throw new AppError(401, "Unauthorized");
    }

    try {
        const decoded = verifyToken(token);
        req.userId = decoded.userId;
    } catch (error) {
        throw new AppError(401, "Unauthorized");
    }
    next();
}

export default authMiddleware