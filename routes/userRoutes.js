import express from "express"
import { singUp, login, profile, logout, deleteAccount } from "../controllers/userControllers.js"
import userAuth from "../middleware/userAuth.js"


const userRouter = express.Router()

// singUp login profile logout

userRouter.post("/singup", singUp)

userRouter.post("/login", login)

userRouter.get("/profile", userAuth, profile)

userRouter.post("/logout", logout)

// delete
userRouter.delete("/delete-account" , userAuth, deleteAccount)

export default userRouter;