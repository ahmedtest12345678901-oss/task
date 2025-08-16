import Joi from "joi";
import { userRole } from "../../DataBase/models/userModel.js";

export const registerSchema = Joi.object({
    name: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid(userRole.user, userRole.admin).default(userRole.user),
});

export const logInSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});
