import jwt from "jsonwebtoken";
import  User  from "../models/userSchema.js";

export const userAuth = async (req, res, next) => {
    try{
        const {token}  = req.cookies;

         if (!token) {
      return res.status(401).json({
        message: "Please login first"
      });
    }


        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const existingUser = await User.findById(decoded.id);

        if(!existingUser){
            return res.status(401).json({message: "User not found"});
        }

        req.user = existingUser;
        next();
    } catch (error) {
        return res.status(401).json({message: "Invalid token"});
    }
}

export default userAuth;