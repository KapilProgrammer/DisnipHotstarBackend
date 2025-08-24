import mongoose from "mongoose";

// const planeItemScema = new mongoose.Schema({
//     user : {
//         type : mongoose.Schema.Types.ObjectId,
//         ref : 'User'
//     },
//     availablePlane : {
//         type : Number,
//         require : true,
//         enum : [0,1,2],
//         default : 0,
//     }
// })

// const subscriptionScema = new mongoose.Schema({
//     plane : {
//         type : [planeItemScema]
//     }
// })

const subscriptionSchema = new mongoose.Schema({
  name: {
    type: String,
    enum: ['Free', 'Gold', 'Premium'],
    required: true,
    unique: true
  },
  quality: {
    type: [String], // e.g., '480p', '720p', '1080p'
    enum: ['480p', '720p', '1080p'],
    required: true
  },
  price: {
    type: Number,
    required: true
  }
}, { timestamps: true });

export const Subscription = mongoose.model('Subscription',subscriptionSchema)