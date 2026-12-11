import { validationResult } from "express-validator";
import AppError from "../errors/AppError.js";

const validationMiddleware = (req, res, next) => {
    const { errors } = validationResult(req); // collects all error messages which is given vaildation rules

    if (errors.length > 0) {
        const error = new AppError(400, "Validation failed");
        /* return object like -
        {
            statusCode: 400,
            message: "Validation failed"
        }
        */

        error.errors = errors.map(err => ({
            field: err.path,
            message: err.msg
        }));
        // error.errors - here one more property will include i.e errors in error named object
        throw error
    }

    next();
}

export default validationMiddleware