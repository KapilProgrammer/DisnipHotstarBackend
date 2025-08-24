import mongoose from "mongoose";

// Page model (e.g., Home, Movies, TV Shows)
const pageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true }, // for routing
}, { timestamps: true });

export const Page = mongoose.model("Page", pageSchema);


// Section model (e.g., Latest Releases, Top Rated on IMDb)
const sectionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true },
  page: { type: mongoose.Schema.Types.ObjectId, ref: "Page", required: true },
}, { timestamps: true });

export const Section = mongoose.model("Section", sectionSchema);

const videoSchema = new mongoose.Schema({
  video: {
    type: String,
    required: true,
  },
  movie_poster: {
    type: String,
    required: true,
  },
  movie_name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: false,
  },
  genre: {
    type: [String],
    enum: [
      "Action",
      "Comedy",
      "Drama",
      "Fantasy",
      "Horror",
      "Mystery",
      "Romance",
      "Thriller",
    ],
    default: [],
  },
  accessable: {
    type: Boolean,
    default: true,
  },

  // 🔹 New fields for categorization
  page: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Page" // from the Page model
  },
  section: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Section" // from the Section model
  },

  // 🔹 Optional extra metadata
  releaseDate: Date,
  qualityLinks: [{
    quality: { type: String, enum: ["360p", "480p", "720p", "1080p", "4k"] },
    url: String,
    membership: { type: String, enum: ["free", "gold", "premium"], default: "free" }
  }],
  subtitles: [{
    language: String,
    url: String,
    isDefault: { type: Boolean, default: false }
  }]

}, { timestamps: true });

export const Video = mongoose.model("Video", videoSchema);
