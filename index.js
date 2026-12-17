import express from "express"
import connectDB from "./config/connectDb.js"
import dotenv from "dotenv"
import cookieParser from "cookie-parser";

// import routes
import userRouter from "./routes/userRoutes.js"
import chatRouter from "./routes/chatRoutes.js"
import messageRouter from "./routes/messageRoutes.js"


dotenv.config()

const app = express()

app.use(express.json())
app.use(cookieParser())


// routes
app.use("/api/user",userRouter)
app.use("/api/chat",chatRouter)
app.use("/api/message",messageRouter)


const startServer = async ()=>{
    try {
        await connectDB(),

        app.listen(process.env.PORT,()=>{
            console.log(`Server has started listening at port  ${process.env.PORT}`);
        })
        
    } catch (error) {
        console.log(error)
        
    }
}

startServer()