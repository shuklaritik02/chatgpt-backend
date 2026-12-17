import express from "express"
import userAuth from "../middleware/userAuth.js"
import {getMessage , sendMessage} from "../controllers/messageControllers.js"

const messageRouter = express.Router();

messageRouter.use(userAuth)


messageRouter.post("/", sendMessage)
messageRouter.get("/:chatId", getMessage)
messageRouter.post("/:chatId", sendMessage)

export default messageRouter;
