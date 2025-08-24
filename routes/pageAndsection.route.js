// routes/meta.routes.js
import express from "express";
import { Page, Section } from "../models/video.model.js";

const router = express.Router();

router.get("", async (req, res) => {
  try {
    const pages = await Page.find();
    const sections = await Section.find();
    res.json({ pages, sections });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
