import mongoose from "mongoose";

async function connectDB(){
    try {
       await mongoose.connect(process.env.MONGO_URI, {
        dbName: "Musify",
       })
       console.log("DB is connected Sucessfully")
    } catch (error) {
       console.log("Error connection to DB", error);
        process.exit(1); 
    }
}

export default connectDB;