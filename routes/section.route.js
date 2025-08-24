import { createSection } from "../controllers/section.controller.js";
import { Section } from "../models/video.model.js";
import express from "express";

const sectionRoute = express.Router();

sectionRoute.post("/createSection", createSection);

sectionRoute.get("/:pageId", async (req, res) => {
  try {
    const sections = await Section.find({ page: req.params.pageId });
    res.json(sections);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch sections" });
  }
});

export default sectionRoute;
