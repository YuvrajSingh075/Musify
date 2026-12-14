import cloudinary from "cloudinary"
import TryCatch from "../utils/tryCatch.js";
import getDataUrl from "../utils/urlGenerator.js";
import albumModel from "../models/album.model.js";
import songModel from "../models/song.model.js";

export const createAlbum = TryCatch(async (req, res) => {
    if (req.user.role !== "artist") {
        return res.status(403).json({
            message: "You are not artist",
        })
    }

    const { title, description } = req.body;

    const file = req.file

    const fileUrl = getDataUrl(file)

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content)

    const album = await albumModel.create({
        title,
        description,
        thumbnail: {
            id: cloud.upload_id,
            url: cloud.secure_url,
        },
    });

    return res.status(201).json({
        message: "Album Added Sucessfully",
        album
    })
})

export const getAllAlbum = TryCatch(async (req, res) => {

    const albums = await albumModel.find();

    return res.status(200).json({
        message: "All albums fetch Sucessfully",
        albums
    })
})

export const createSong = TryCatch(async (req, res) => {
    if (req.user.role !== "artist") {
        return res.status(403).json({
            message: "Unauthorized, you are not artist"
        })
    }

    const { title, description, singer, album } = req.body;

    const file = req.file;

    const fileUrl = getDataUrl(file);

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content, {
        resource_type: "video",
    })

    const song = await songModel.create({
        title,
        description,
        singer,
        audio: {
            id: cloud.public_id,
            url: cloud.secure_url,
        },
        album,
    })

    return res.status(201).json({
        message: "Song Added Succesfully",
        song
    })
})

export const Addthumbnail = TryCatch(async (req, res) => {
    if (req.user.role !== "artist") {
        return res.status(403).json({
            message: "You are not artist",
        })
    }

    const file = req.file
    if (!file) {
        return res.status(400).json({
            message: "Please select a thumbnail image",
        })
    }

    const fileUrl = getDataUrl(file)

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content)

    await songModel.findByIdAndUpdate(
        {_id: req.params.id},
        {thumbnail: {
            id: cloud.public_id,
            url: cloud.secure_url,
        }},
        {new: true},
    )

    return res.status(201).json({
        message: "Thumbnail added Successfully"
    })
})

export const getAllSongs = TryCatch(async (req, res) => {

    const songs = await songModel.find();

    return res.status(200).json({
        message: "All Songs fetch Sucessfully",
        songs
    })
})

export const getAllSongsByAlbum = TryCatch(async (req, res) => {

    const album = await albumModel.findById(req.params.id)
    const songs = await songModel.find({ album: req.params.id });

    return res.status(200).json({
        message: "All Album Songs fetch Sucessfully",
        album,
        songs
    })
})

export const deleteSong = TryCatch(async (req, res) => {

    const song = await songModel.findById(req.params.id);

    await song.deleteOne();

    return res.status(200).json({
        message: "Song deleted Successfully"
    })
})

export const getSingleSong = TryCatch(async(req, res) => {

    const song = await songModel.findById(req.params.id);

    return res.status(200).json({
        message: "Song fetch Sucessfully",
        song,
    })
})