import { FaBookmark, FaMusic, FaRegBookmark } from "react-icons/fa"
import { CiPause1 } from "react-icons/ci";
import { CiPlay1 } from "react-icons/ci";
import Layout from "../components/Layout"
import { SongData } from "../context/Song"
import { useParams } from "react-router-dom"
import { useEffect } from "react"
import { UserData } from "../context/User";
import SongTable from "../components/SongTable";

const Song = () => {
    const { id } = useParams();
    const { song, isPlaying, setIsPlaying, setSelectedSong, } = SongData()
    const { addToPlayList, user } = UserData()

    const saved = user.playlist?.includes(id) ?? false

    useEffect(() => {
        if (id) {
            setSelectedSong(id)
        }
    }, [id, setSelectedSong])


    const songLoading = song?._id === id
    return (
        <Layout>
            {songLoading ? (
                <div className="pb-8">
                    <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:items-end">
                        {song.thumbnail?.url ? (
                            <img src={song.thumbnail?.url}
                                alt="Song Cover"
                                className="h-48 w-48 rounded-lg object-cover"
                            />
                        ) : (
                            <div className="flex h-48 w-48 items-center justify-center rounded-lg bg-[#18231b] text-5xl text-[#1DB954]">
                                <FaMusic />
                            </div>
                        )}

                        <div className="sm:text-left text-center mb-6 w-full">
                            <p className="text-sm text-gray-400">Music</p>
                            <h1 className="mt-2 text-3xl font-bold">{song.title}</h1>
                            <p className="text-sm text-gray-300">{song.singer}</p>
                            <p className="mt-2 text-sm text-gray-300">{song.description}</p>
                            <div className="flex gap-6 items-center justify-center sm:justify-start mt-5">
                                <button onClick={() => setIsPlaying((id) => !id)}
                                    className="flex gap-2 items-center text-black font-semibold px-4 py-1 rounded-2xl bg-[#1ED760] hover:bg-[#1DB954] ">
                                    {isPlaying ? (<><CiPause1 /><>Playing</></>) : (<><CiPlay1 /><>Play</></>)} </button>
                                <p onClick={() => addToPlayList(song?._id)}
                                    className="flex gap-2 items-center text-sm text-gray-300">{saved ? <FaBookmark /> : <FaRegBookmark />}Save to playlist !</p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <p>Loading song details...</p>
            )}

            <div>
                <h1 className="my-2 text-2xl font-bold">More From Related Album</h1>
                <SongTable />
            </div>
        </Layout>
    )
}

export default Song
