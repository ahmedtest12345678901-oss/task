import bcrypt from "bcrypt";
import userModel, { userRole } from "../../DataBase/models/userModel.js";
import { generateToken } from "../../token/generateToken.js";
import { nanoid } from "nanoid";


export const signUp = async (req, res, next) => {

    const { name, email, password, role } = req.body;

    const isEmailExists = await userModel.findOne({ email });
    if (isEmailExists) {
        throw new Error("Email already exists", { cause: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, +process.env.SALT_ROUND);

    const newUser = await userModel.create({
        name,
        email,
        password: hashedPassword,
        role
    });

    return res.status(201).json({
        message: "User created successfully",
        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        }
    });

};




export const logIn = async (req, res, next) => {



    const { email, password } = req.body

    const user = await userModel.findOne({ email })
    if (!user) {
        throw new Error("User not found or already confirmed.", { cause: 404 });

    }

    const matchPass = await bcrypt.compare(password, user.password);

    if (!matchPass) {
        throw new Error("password wrong", { cause: 404 });

    }

    const token = await generateToken({
        payload: {
            id: user._id,
            email: user.email
        },
        SIGNATURE: process.env.ACCESS_TOKEN_Member,
        options: { expiresIn: "1h", jwtid: nanoid() }
    });




    return res.status(201).json({ message: "user_login", token })



}




export const getProfile = async (req, res, next) => {
    return res.status(200).json({
        message: "User information ..............",
        user: req.user
    });
};
