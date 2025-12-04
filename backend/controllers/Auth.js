const bcrypt = require('bcrypt');
const axios = require('axios');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();


exports.manualSignup = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All Fields are Required"
            })
        }

        const existingUser = await User.findOne({ email });
        if(existingUser.authProvider == 'google'){
            return res.status(400).json({
                success: false,
                message: "User already exists. Please log in with google."
            })
        }
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists. Please log in."
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            authProvider: "manual"
        });

        const userWithoutPassword = { ...user._doc };
        delete userWithoutPassword.password;

        const token = jwt.sign({ id: user._id, email: user.email },
            process.env.JWT_SECRET, { expiresIn: '1d' });

        return res.status(201).json({
            success: true,
            message: "User Created Successfully",
            user: userWithoutPassword,
            token
        })

    } catch (error) {
        console.log("Error in Manually Signup:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while creating the User Manually",
            error: error.message,
        })
    }
}

exports.manualLogin = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All Fields are Required"
            })
        }

        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({
                success: false,
                message: "User not found. Please Sign up first."
            })
        }

        if (!existingUser.password) {
            return res.status(400).json({
                success: false,
                message: "You signed up with Google. Please use Google login."
            })
        }

        const checkPassword = await bcrypt.compare(password, existingUser.password);
        if (!checkPassword) {
            return res.status(400).json({
                success: false,
                message: "Invalid Password"
            })
        }

        const userWithoutPassword = { ...existingUser._doc };
        delete userWithoutPassword.password;

        const token = jwt.sign({ id: existingUser._id, email: existingUser.email },
            process.env.JWT_SECRET, { expiresIn: '1d' });

        return res.status(201).json({
            success: true,
            message: "User Logged In Successfully",
            token,
            user: userWithoutPassword
        })

    } catch (error) {
        console.log("Error in Manually Login:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while Logging the User Manually",
            error: error.message,
        })
    }
}

exports.googleLogin = async (req, res) => {
    try {
        const { token } = req.body;

        // Fetch user info directly using the access token
        const googleResponse = await axios.get(
            `https://www.googleapis.com/oauth2/v3/userinfo`,
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );

        const { sub: googleId, email, name, picture } = googleResponse.data;

        let existingUser = await User.findOne({ email });

        if (!existingUser) {
            existingUser = await User.create({
                name,
                email,
                picture,
                googleId,
                authProvider: "google",
            });
        } else if (!existingUser.googleId) {
            existingUser.googleId = googleId;
            existingUser.name = name;
            existingUser.picture = picture;
            existingUser.authProvider = "google";
            await existingUser.save();
        }

        const userWithoutPassword = { ...existingUser._doc };
        delete userWithoutPassword.password;

        const jwtToken = jwt.sign(
            { userId: existingUser._id, email: existingUser.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            message: "Google Login Successful",
            token: jwtToken,
            user: userWithoutPassword,
        });
    } catch (error) {
        console.error("Error in Google Login:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while logging in with Google",
            error: error.message,
        });
    }
};