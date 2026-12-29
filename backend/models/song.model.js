import mongoose from "mongoose";

const songSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,

    },
    description: {
        type: String,
        required: true,
    },
    singer: {
        type: String,
        required: true,
    },
    thumbnail: {
        id: String,
        url: String
    },
    audio: {
        id: String,
        url: String
    },
    album: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ["Hindi", "Punjabi", "Trending"],
    },
},{
    timestamps: true
})

const songModel = mongoose.model("songs", songSchema)

export default songModel;