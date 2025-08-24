import express from "express";
import getMarvelData from "../controllers/charachter.controller.js";

const marvelRouter = express.Router();

marvelRouter.get("/characters", async (req, res) => {
  try {
    const characters = await getMarvelData('characters');
    
    res.json(characters);
  }
    catch (error) {
    console.error('Error fetching characters:', error);
    res.status(500).json({ error: 'Failed to fetch characters' });
  }
});

export default marvelRouter;