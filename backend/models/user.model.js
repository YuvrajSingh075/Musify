import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: [6, "Password should contain more than 6 character"],
    },
    role: {
        type: String,
        enum: {
            values: ["user", "artist"]
        },
    },
    playlist: [
        {
            type: String,
            required: true,
        },
    ],
    resetOtp: String,
    otpExpiry: Date,

}, {
    timestamps: true
})

const userModel = mongoose.model("user", userSchema);

export default userModel;