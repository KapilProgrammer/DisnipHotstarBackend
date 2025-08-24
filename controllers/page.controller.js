import { Page } from "../models/video.model.js";
import { v4 as uuidv4 } from "uuid"; // install with: npm install uuid

export const createPage = async (req, res) => {
    try {
        const { name, slug } = req.body;
        if (!name || !slug) {
            return res.status(400).json({ success: false, message: "Name and slug are required" });
        }

        const newPage = new Page({
            pageId: uuidv4(), // custom unique ID for each page
            name,
            slug
        });

        await newPage.save();
        res.status(201).json({ success: true, message: "Page created successfully", data: newPage });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
    }
};
