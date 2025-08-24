import { userLogin,userRegister, verifyOTP } from "../controllers/user.controller.js";
import express from "express"
import { upload } from "../middlewares/multer.config.js";

const user = express.Router()

user.post('/register',upload.single("profile_img"),userRegister)
user.post('/login',userLogin)
user.post('/verify-otp',verifyOTP)

export default user