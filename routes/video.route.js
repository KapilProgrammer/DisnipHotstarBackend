import express from "express";
import { uploadVideo, getVideo, getVideosByPage } from "../controllers/video.controller.js";
import { upload } from "../middlewares/multer.config.js";
import { Page, Section, Video } from "../models/video.model.js";

const router = express.Router();

// Upload video
router.post(
  "/upload",
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "movie_poster", maxCount: 1 },
  ]),
  uploadVideo
);

// ✅ Get videos by pageName (string)
router.get("/page/:page", getVideosByPage);

// ✅ Get all pages with their sections + movies
router.get("/pages", async (req, res) => {
  try {
    const pages = await Page.find();

    const allPages = await Promise.all(
      pages.map(async (page) => {
        const sections = await Section.find({ page: page._id });

        const sectionData = await Promise.all(
          sections.map(async (sec) => {
            const movies = await Video.find({ section: sec._id });
            
            return {
              section: sec.name,
              movies,
            };
          })
        );
        

        return {
          page: page.name,
          sections: sectionData,
        };
      })
    );

    res.status(200).json(allPages);
  } catch (err) {
    console.error("Get Video Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get video by MongoDB ObjectId
router.get("/id/:id", getVideo);

export default router;
