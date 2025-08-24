import { Section } from "../models/video.model.js";

export const createSection = async (req,res) => {
    try {
        const { name, slug, pageId } = req.body;
        if(!name || !slug || !pageId) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const section = new Section({
            name,
            slug,
            page: pageId
        });      
        await section.save();
        res.status(201).json({ message: "Section created successfully", section });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
        console.log("Error at createSection:", error);
    }
}