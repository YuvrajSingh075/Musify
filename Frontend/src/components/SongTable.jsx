import { FaBookmark, FaMusic, FaPlay, FaRegBookmark } from "react-icons/fa";
import { SongData } from "../context/Song";
import { UserData } from "../context/User";


const SongTable = ({albumSongs}) => {
    const { songs:allSongs, isPlaying, setIsPlaying, selectedSong, setSelectedSong, } = SongData() //songs:allSongs
    const { addToPlayList, user } = UserData()

    // Album page prop bheje toh us list ko lo,
    // warna context ke saare songs use karo
    const songsToshow = albumSongs ?? allSongs

    const songPlayHandler = (songId) => {
        if(selectedSong === songId && isPlaying){
            setIsPlaying(false)
        } else {
            setSelectedSong(songId)
            setIsPlaying(true)
        }
    }

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-162.5 text-left">
                    <thead>
                        <tr className="border-b border-gray-600 text-sm text-gray-400">
                            <th className="px-3 py-3 font-normal">#</th>
                            <th className="px-3 py-3 font-normal">Title</th>
                            <th className="px-3 py-3 font-normal">Artist</th>
                            <th className="px-3 py-3 font-normal">Description</th>
                            <th className="px-3 py-3 text-right font-normal">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {songsToshow.map((song, index) => {

                            return (
                                <tr
                                    key={song._id}
                                    className="group border-b border-transparent text-gray-300 hover:bg-white/10"
                                >
                                    <td className="px-3 py-3">{index + 1}</td>

                                    <td className="px-3 py-3">
                                        <div className="flex items-center gap-3">
                                            {song.thumbnail?.url ? (
                                                <img
                                                    src={song.thumbnail.url}
                                                    alt=""
                                                    className="h-12 w-12 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="grid h-12 w-12 place-items-center rounded bg-[#18231b] text-[#1ED760]">
                                                    <FaMusic />
                                                </div>
                                            )}
                                            <span className="font-medium text-white">{song.title}</span>
                                        </div>
                                    </td>

                                    <td className="px-3 py-3">{song.singer}</td>

                                    <td className="max-w-48 truncate px-3 py-3">
                                        {song.description}
                                    </td>

                                    <td className="px-3 py-3">
                                        <div>
                                            <button onClick={() => addToPlayList(song?._id)}
                                                className="p-2 text-[#1ED760]"
                                                aria-label="Save song to playlist"
                                            >{user.playlist?.includes(song._id) ? <FaBookmark /> : <FaRegBookmark />}</button>

                                            <button onClick={() =>  songPlayHandler(song?._id) }
                                                aria-label={`Play ${song.title}`}
                                                className="p-2 text-white hover:text-[#1ED760]"
                                            >{<FaPlay />}</button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default SongTable;
