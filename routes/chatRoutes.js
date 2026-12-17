import express from "express";
import userAuth from "../middleware/userAuth.js";

import { createChat, deleteChat, getRecentChats, getSingleChat } from "../controllers/chatControllers.js";


const chatRouter = express.Router()

chatRouter.use(userAuth)

// createChat , deleteChats, singleChat, getRecentChats

chatRouter.post("/createChat", createChat)

chatRouter.get("/getRecentChats", getRecentChats)

chatRouter.get("/getSingleChat/:chatId", getSingleChat)

chatRouter.delete("/deleteChats/:chatId", deleteChat)

export default chatRouter;