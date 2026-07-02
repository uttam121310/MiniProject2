const mongoose = require("mongoose");

const connectDB =async () =>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongoose connected");
    }
    catch(err){
        console.log("Unable to connect DB", err)
    }
};

module.exports = connectDB;