import { User } from '../models/user.model.js';
import { uploadPhotoOrVideo } from '../config/cloudnary.js';
import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

// Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

let otpStore = {};

// -------------------- Register --------------------
export const userRegister = async (req, res) => {
  try {
    const { userName, mobileNumber, subscription_Plane, userType } = req.body;

    const existingUser = await User.findOne({ mobileNumber });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    let profile_img = null;
    if (req.file?.path) {
      const uploadResult = await uploadPhotoOrVideo(req.file.path);
      if (uploadResult?.secure_url) {
        profile_img = uploadResult.secure_url;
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

// -------------------- Login (Send OTP) --------------------
export const userLogin = async (req, res) => {
  try {
    const { mobileNumber } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore[mobileNumber] = { otp, expiresAt: Date.now() + 2 * 60 * 1000 }; // 2 min expiry

    await client.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: `+91${mobileNumber}`,
    });

    res.json({ success: true, message: "OTP sent!" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Failed to send OTP" });
  }
};

// -------------------- Verify OTP --------------------
export const verifyOTP = async (req, res) => {
  try {
    const { mobileNumber, otp } = req.body;
    const record = otpStore[mobileNumber];

    if (record && record.otp === otp && record.expiresAt > Date.now()) {
      delete otpStore[mobileNumber];
      return res.status(200).json({ success: true, message: "OTP verified" });
    }

    return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
