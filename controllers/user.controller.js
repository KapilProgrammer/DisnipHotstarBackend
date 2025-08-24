import { User } from '../models/user.model.js';
import { uploadPhotoOrVideo } from '../config/cloudnary.js';
import { generateOTP } from '../config/generateOTP.js';
import twilio from "twilio";
require("dotenv").config();

export const userRegister = async (req, res) => {
    try {
        const { userName, mobileNumber, subscription_Plane, userType } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ mobileNumber });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        // Upload profile image to Cloudinary
        let profile_img = null;
        if (req.file?.path) {
            const uploadResult = await uploadPhotoOrVideo(req.file.path);
            if (uploadResult && uploadResult.secure_url) {
                profile_img = uploadResult.secure_url;
            } else {
                console.log("Image upload failed");
            }
        }

        const newUser = new User({
            userName,
            profile_img,
            mobileNumber,
            subscription_Plane,
            userType
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: `Registered as ${newUser.userType}`,
            user: newUser
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};


const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);
let otpStore = {};

export const userLogin = async (req, res) => {
    const { mobileNumber } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore[mobileNumber] = otp;

    client.messages.create({
        body: `Your OTP is ${otp}`,
        from: "+919303461206", // Twilio number
        to: `+91${mobileNumber}`
    })
        .then(() => {
            res.json({ success: true, message: "OTP sent!" });
        })
        .catch(err => {
            console.error(err);
            res.json({ success: false, message: "Failed to send OTP" });
        });
};

// app.post("/api/user/login", (req, res) => {
//   const { mobileNumber } = req.body;
//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   otpStore[mobileNumber] = otp;

//   client.messages.create({
//     body: `Your OTP is ${otp}`,
//     from: "+919303461206", // Twilio number
//     to: `+91${mobileNumber}`
//   })
//   .then(() => {
//       res.json({ success: true, message: "OTP sent!" });
//     })
//     .catch(err => {
//         console.error(err);
//         res.json({ success: false, message: "Failed to send OTP" });
//     });
// });


export const verifyOTP = async (req, res) => {
    try {
        const { mobileNumber, otp } = req.body;

        if (otpStore[mobileNumber] && otpStore[mobileNumber] == otp) {
            delete otpStore[mobileNumber]; // clear OTP after success
            return res.status(200).json({ success: true, message: "OTP verified" });
        }

        return res.status(400).json({ success: false, message: "Invalid OTP" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

