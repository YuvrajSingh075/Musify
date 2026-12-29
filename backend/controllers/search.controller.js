import albumModel from "../models/album.model.js";
import songModel from "../models/song.model.js";
import TryCatch from "../utils/tryCatch.js";

export const searchCatelog = TryCatch(async (req, res) => {
  const searchText = req.query.q?.trim();

  if (!searchText) {
    return res.status(400).json({
      message: "Search query is required",
    });
  }

  // Escape regex characters supplied by the user.
  const safeQuery = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const searchRegex = new RegExp(safeQuery, "i");

  const [songs, albums] = await Promise.all([
    songModel
      .find({
        $or: [
          { title: searchRegex },
          { description: searchRegex },
          { singer: searchRegex },
        ],
      })
      .select("title thumbnail singer description")
      .limit(10),

    albumModel
      .find({
        $or: [
          { title: searchRegex },
          { description: searchRegex },
        ],
      })
      .select("title thumbnail description")
      .limit(10),
  ]);

  return res.status(200).json({
    message: "Search results fetched successfully",
    query: searchText,
    songs,
    albums,
  });
});