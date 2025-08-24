import { Page, Video } from "../models/video.model.js";
import { uploadPhotoOrVideo } from "../config/cloudnary.js";

export const uploadVideo = async (req, res) => {
  try {
    const videoFilePath = req.files?.video?.[0]?.path;
    const posterFilePath = req.files?.movie_poster?.[0]?.path;

    if (!videoFilePath || !posterFilePath) {
      return res.status(400).json({
        success: false,
        message: "Both video and poster are required",
      });
    }

    const uploadedVideo = await uploadPhotoOrVideo(videoFilePath);
    const uploadedPoster = await uploadPhotoOrVideo(posterFilePath);

    if (!uploadedVideo || !uploadedPoster) {
      return res
        .status(500)
        .json({ success: false, message: "Upload to Cloudinary failed" });
    }

    const pageId = req.body.page && req.body.page.trim() !== "" ? req.body.page : undefined;
const sectionId = req.body.section && req.body.section.trim() !== "" ? req.body.section : undefined;

    const newVideo = new Video({
      video: uploadedVideo.secure_url,
      movie_poster: uploadedPoster.secure_url,
      movie_name: req.body.movie_name,
      description: req.body.description || "",
      genre: typeof req.body.genre === "string"
      ? req.body.genre.split(",").map((g) => g.trim())
      : req.body.genre,
      accessable: req.body.accessable || true,
       page: pageId,
  section: sectionId,
    });



    await newVideo.save();

    res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      data: newVideo,
    });
  } catch (error) {
    console.error("Upload Video Error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res
        .status(404)
        .json({ success: false, message: "Video not found" });
    }
    res.status(200).json({ success: true, video });
  } catch (error) {
    console.error("Get Video Error:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const getVideosByPage = async (req, res) => {
  try {
    const { page } = req.params;
    const data = await Page.find({ page })
      .populate({
        path: "sections",
        populate: { path: "movies" }
      });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

