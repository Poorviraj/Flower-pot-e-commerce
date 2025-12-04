const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const User = require('../models/User');
dotenv.config();

exports.authMiddleware = async (req, res, next) => {
    try {

        const token = req.header('Authorization')?.replace('Bearer ', "");
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            })
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decode.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.log("Error in Auth Middleware:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while Authorization",
            error: error.message,
        })
    }
}


exports.isAdmin = (req, res, next) => {
    try{
        if (req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admins only.",
            });
        }
        next();
    } catch(error){
        console.log("Error in Admin Middleware:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while Admin Authorization",
            error: error.message,
        })
    }
    
};