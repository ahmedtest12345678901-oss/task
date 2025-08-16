
import userModel from "../DataBase/models/userModel.js";
import { verifyToken } from "../token/verifyToken.js";



export const authentication = async (req, res, next) => {
    try {
        const { authorization } = req.headers;

        if (!authorization) {
            return res.status(401).json({ message: "Token is required" });
        }

        const [prefix, token] = authorization?.split(' ');

        if (!prefix || !token) {
            return res.status(400).json({ message: "Invalid token format" });
        }

        let signature = '';
        if (prefix.toLowerCase() == "bearer") {
            signature = "member";
        } else if (prefix.toLowerCase() == "admin") {
            signature = "admin";
        } else {
            return res.status(400).json({ message: "Invalid prefix token" });
        }

        const decoded = await verifyToken({ token: token, SIGNATURE: signature });

        if (!decoded?.email) {
            return res.status(400).json({ message: "Invalid  token" });
        }
       

        const user = await userModel.findById(decoded.id).select("-password");



        req.user = user;
        req.decoded = decoded;
        return next();

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};


