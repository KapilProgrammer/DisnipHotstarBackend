import mongoose from "mongoose";
import { Subscription } from "./models/subscription.model.js"; // adjust path if needed
import dotenv from "dotenv";
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGOODB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("MongoDB connected.");
  seedSubscriptions();
}).catch((err) => console.error("MongoDB connection error:", err));

// Insert Free, Gold, Premium plans
async function seedSubscriptions() {
  try {
    const existing = await Subscription.find({});
    if (existing.length > 0) {
      console.log("Plans already exist.");
      process.exit(0);
    }

    const plans = [
      { name: "Free", quality: ["480p"], price: 0 },
      { name: "Gold", quality: ["480p", "720p"], price: 199 },
      { name: "Premium", quality: ["480p", "720p", "1080p"], price: 399 }
    ];


    const result = await Subscription.insertMany(plans);
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}
