import mongoose from "mongoose";

const serverDB = async ()=>{
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Database Successfully");
}


export default serverDB;