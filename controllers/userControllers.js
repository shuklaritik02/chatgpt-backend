import User from "../models/userSchema.js";
import Chat from "../models/chatSchema.js";
import Message from "../models/messageSchema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
 import {signupValidation, loginValidation} from "../validator/userValidator.js"

// singup , login , profile , logout

 const createToken = (id,email)=>{
    
    if(!process.env.JWT_SECRET){
        throw new Error("JWT Secret key is Missing");
    }

    const token =  jwt.sign({id,email}, process.env.JWT_SECRET,{expiresIn:"1h"});
    return token;
}


const cookieOption = {
    httpOnly : true,
    secure : false,
    maxAge : 60*60*1000
}

export const singUp = async(req , res)=>{
    try {

        const result = signupValidation.safeParse(req.body);

        if(!result.success){
            return res.status(400).json({
               message: result.error.issues[0].message
            })
        }



        const {email , name ,age , password} = result.data

       
        const user = await User.findOne({email})

        if (user) {
            res.status(409).json({
                message : "user aready exist"
            })
        }

        // hash password

        const hashPassword = await bcrypt.hash(password, 12)

        const userCreated = await User.create({
            name,
            age,
            email,
            password: hashPassword
        })

        // create token
        const token = createToken(userCreated._id, userCreated.email)

        res.cookie("token", token, cookieOption)
        res.status(201).json({
            message : "user created successfully",
            name,
            age,
            email
        })
    } catch (error) {
        res.status(500).json({
            message : "internal server error"
        })
    }

}
export const login = async(req , res)=>{

    try {

        const result = loginValidation.safeParse(req.body);

        if(!result.success){
            return res.status(400).json({
               message: result.error.issues[0].message
            })
        }

         const {email , password} = result.data

   

    // check user exist or not

    const existingUser = await User.findOne({email})

    // if user not exist
    if (!existingUser) {
        return res.status(404).json({
            message : "user not found"
        })
    }

    // check password is correct or not

    const isMatch = await bcrypt.compare(password, existingUser.password)

    // if password not match
    if(!isMatch){
        return res.status(401).json({
            message : "invalid password"
        })
    }
    
    // create token
    const token = createToken(existingUser._id, existingUser.email)

    // send token in cookie
    res.cookie("token", token, cookieOption)

    // send response
    res.status(200).json({
        message : "login successful",
        name : existingUser.name,
        age : existingUser.age,
        email : existingUser.email,
        usage : existingUser.usage
    })

    }  catch (error) {
        res.status(500).json({
            message : "internal server error"
        })
    }

   

}


export const logout = async(req , res)=>{

    // clear cookie
    res.clearCookie("token", {
        httpOnly : true,
        secure : false  
    })
    
    res.status(200).json({
        message : "logout successful"
        })
        
}

export const profile = async(req , res)=>{

    try {

        res.status(200).json({
            message : "profile fetched successfully",
            name : req.user.name,
            age : req.user.age,
            email : req.user.email,
            usage : req.user.usage
        })

    } catch (error) {
        res.status(500).json({
            message : "internal server error"
        })
    }
    

}


export const deleteAccount = async (req, res) => {
  try {
    // 1. Authenticated user ki ID
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: "User not authenticated"
      });
    }

    // 2. User ke chats find karo
    const chats = await Chat.find({ userId }).select("_id");

    const chatIds = chats.map((chat) => chat._id);

    // 3. Un chats ke messages delete karo
    await Message.deleteMany({
      chatId: { $in: chatIds }
    });

    // 4. User ke chats delete karo
    await Chat.deleteMany({ userId });

    // 5. User account delete karo
    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // 6. Authentication cookie clear karo
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? "none"
          : "lax"
    });

    return res.status(200).json({
      message: "Account deleted successfully"
    });

  } catch (err) {
    console.error("Delete account error:", err);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};
 




