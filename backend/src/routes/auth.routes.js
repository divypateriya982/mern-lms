import { Router } from "express";
import { signInValidationRules, signUpValidationRules } from "../validators/auth.validator.js";
import validationMiddleware from "../middlewares/validation.middleware.js";
import { signin, signout, signup } from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("/signup", signUpValidationRules, validationMiddleware, signup);
authRouter.post("/signin", signInValidationRules, validationMiddleware, signin);
authRouter.post("/signout", signout);

export default authRouter