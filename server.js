// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from 'url';
// import connectDB from "./config/db.js";

// import user from "./routes/user.route.js";
// import video from "./routes/video.route.js";
// import updatePlan from "./routes/upgradeSubs.route.js";
// import pageRouter from "./routes/pageAndsection.route.js";
// // import sectionRoute from "./routes/section.route.js";

// dotenv.config();
// const app = express();

// // Needed for __dirname in ES modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Serve static files from "public" folder
// app.use(express.static(path.join(__dirname, 'public')));

// // DB Connection
// await connectDB();


// // Routes
// app.get("/", (req, res) => {
//   res.send("API is working!");
// });

// app.use('/api/user', user);
// app.use('/api/video', video);
// app.use('/api/updatePlan', updatePlan);
// app.use('/api/meta', pageRouter);
// // app.use('/api/section', sectionRoute);


// // Start Server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log("Server is running"));


////////////////////////////////////////////////////////////////////////


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from 'url';
import axios from "axios";
import md5 from "md5";
import connectDB from "./config/db.js";

import user from "./routes/user.route.js";
import video from "./routes/video.route.js";
import updatePlan from "./routes/upgradeSubs.route.js";
import pageRouter from "./routes/pageAndsection.route.js";
import sectionRoute from "./routes/section.route.js";
import crypto from "crypto";

dotenv.config();
const app = express();

// Needed for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Custom CORS policy
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://disnip-hotstar-front-end.vercel.app",
    "https://disnip-hotstar-front-end-git-main-kapils-projects-f1ee47d5.vercel.app" // add this
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};

app.use(cors(corsOptions));
app.options("disnip-hotstar-front-end.vercel.app", cors(corsOptions));


// Middleware
app.use(express.json());

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// DB Connection
await connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("API is working!");
});

app.use('/api/user', user);
app.use('/api/video', video);
app.use('/api/updatePlan', updatePlan);
app.use('/api/meta', pageRouter);
app.use('/api/section', sectionRoute);
// app.use('/marvel',marvelRouter);
app.get("/api/characters", async (req, res) => {
  try {
    const ts = new Date().getTime().toString();
    const publicKey = process.env.VITE_APP_MARVEL_PUBLIC_KEY;
    const privateKey = process.env.VITE_APP_MARVEL_PRIVATE_KEY;
    const hash = crypto
      .createHash("md5")
      .update(ts + privateKey + publicKey)
      .digest("hex");

    const response = await axios.get("https://gateway.marvel.com/v1/public/characters", {
      params: {
        ts,
        apikey: publicKey,
        hash,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("❌ Backend error:", error.response?.data || error.message);
    res.status(500).json({ error: error.message });
  }
});
app.get("/api/news", async (req, res) => {
  try {
    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: "Marvel",
        apiKey: process.env.NEWS_API_KEY,  // keep it secret
      },
    });
    res.json(response.data);
  } catch (err) {
    console.error("NewsAPI error:", err.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});


// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

