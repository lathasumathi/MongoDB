const mongoose=require("mongoose");

const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/mytasks");
        console.log("MongoDB connected");
    } 
    catch (error) {
        console.log("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;