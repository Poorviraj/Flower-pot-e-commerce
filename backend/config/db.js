const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = async()=>{
    await mongoose.connect(process.env.MONGO_URI).
    then(()=>{
        console.log("Mongo DB connected Successfully");
    }).catch((error)=>{
        console.log(error, "Error while connected with Mongo DB")
    })
}

module.exports = connectDB;