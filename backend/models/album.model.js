import mongoose from "mongoose";

const albumSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ["Hindi", "Punjabi", "Trending"],
    },
    thumbnail: {
        id: String,
        url: String
    }

},{
    timestamps: true,
})

const albumModel = mongoose.model("Album", albumSchema)

export default albumModel;