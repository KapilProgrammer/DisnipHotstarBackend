import { User } from '../models/user.model.js';

export const checkAdmin = async (req, res, next) => {
  try {
    const { mobileNumber } = req.body;

    // ✅ Fix 1: Find user correctly
    const user = await User.findOne({ mobileNumber });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Exist",
      });
    }

    // ✅ Fix 2: Use proper check for userType
    if (user.userType !== 'admin') {
      return res.status(403).json({
        success: false,
        message: "Sorry, you are not authorized to upload videos",
      });
    }

    // Attach user to request for later use
    req.user = user;
    next();

  } catch (error) {
    console.error("checkAdmin error:", error); // Add this line to debug
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
