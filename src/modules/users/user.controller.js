import { Router } from "express";
import { logInSchema, registerSchema } from "./user.validation.js";
import { getProfile, logIn, signUp } from "./user.service.js";
import { validation } from "../../middleware/validation.js";
import { authentication } from "../../middleware/authentication.js";

const userRouter = Router();

userRouter.post("/register", validation(registerSchema), signUp);
userRouter.post("/logIn", validation(logInSchema), logIn)
userRouter.get("/getProfile", authentication, getProfile)


export default userRouter
