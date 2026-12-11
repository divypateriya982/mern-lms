import { body } from "express-validator";

export const signUpValidationRules = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 3, max: 20 })
        .withMessage("Name must be between 3 and 20 characters")
        .matches(/^[a-zA-Z ]+$/)
        .withMessage("Name must contain only letters and spaces"),

    body("description")
        .optional()
        .trim()
        .isString()
        .withMessage("Description must be a string")
        .isLength({max: 200})
        .withMessage("Description can not exceed 200 characters"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please enter a valid email")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 8, max: 20 })
        .withMessage("Password must be between 8 and 20 characters")
        .isStrongPassword({
            minLowercase: 1,
            minUppercase: 1,
            minNumbers: 1,
            minSymbols: 1,
        })
        .withMessage("Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number and 1 symbol"),
    
    body("role")
        .notEmpty()
        .withMessage("Role is required")
        .isIn(["student", "educator"])
        .withMessage("Invalid role"),

    body("photoUrl")
        .optional()
        .isURL()
        .withMessage("Please provide a valid photo URL")

];

export const signInValidationRules = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please enter a valid email")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
];