import mongoose from "mongoose";
import Config from "./config.js"
const ConenctToDB = async()=>{

    try {
        await mongoose.connect(Config.MONGO_URI)
        console.log("mongodb connected successfully");
        
    } catch (error) {
        console.log(error);
        
    }
}
export default ConenctToDB;