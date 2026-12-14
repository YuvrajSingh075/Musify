import { useNavigate, useParams } from "react-router-dom"
import { CiPause1 } from "react-icons/ci";
import { CiPlay1 } from "react-icons/ci";
import Layout from "../components/Layout"
import { SongData } from "../context/Song"
import { UserData } from "../context/User"
import { useEffect } from "react"
import { FaBookmark, FaMusic, FaRegBookmark } from "react-icons/fa"
import SongTable from "../components/SongTable";

const Album = () => {
    const { id } = useParams()
    const { album, fetchSingleAlbum, selectedSong, setSelectedSong, albumSongs, isPlaying, setIsPlaying } = SongData()
    const { addToPlayList, user } = UserData()

    const navigate = useNavigate()
    const saved = user.playlist?.includes(id) ?? false

    const firstSong = albumSongs[0]
    const firstSongIsPlaying =
        firstSong && selectedSong === firstSong._id && isPlaying

    const handleAlbumPlay = () => {
        if (!firstSong) return

        if (firstSongIsPlaying) {
            setIsPlaying(false)
        } else {
            setSelectedSong(firstSong._id)
            setIsPlaying(true)
        }
    }

    useEffect(() => {
        if (id) {
            fetchSingleAlbum(id)
        }
    }, [id, fetchSingleAlbum])

    return (
        <Layout>
            <div className="pb-8">
                {album ? (
                    <>
                        <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:items-end">
                            {album.thumbnail?.url ? (
                                <img src={album.thumbnail?.url}
                                    alt={album.title}
                                    className="h-48 w-48 rounded-lg object-cover" />
                            ) : (
                                <div className="flex h-48 w-48 items-center justify-center rounded-lg bg-[#18231b] text-5xl text-[#1DB954]">
                                    <FaMusic />
                                </div>
                            )}

                            <div className="sm:text-left text-center mb-6 w-full">
                                <p className="text-sm text-gray-400">Music</p>
                                <h1 className="mt-2 text-3xl font-bold">{album.title}</h1>
                                <p className="mt-3 text-sm text-gray-400">
                                    {albumSongs.length} songs
                                </p>
                                <div className="flex gap-6 items-center justify-center sm:justify-start mt-5">
                                    <button onClick={handleAlbumPlay}
                                        className="flex gap-2 items-center text-black font-semibold px-4 py-1 rounded-2xl bg-[#1ED760] hover:bg-[#1DB954] ">
                                        {isPlaying ? (<><CiPause1 /><>Playing</></>) : (<><CiPlay1 /><>Play</></>)} </button>
                                    <p onClick={() => addToPlayList(album?._id)}
                                        className="flex gap-2 items-center text-sm text-gray-300">{saved ? <FaBookmark /> : <FaRegBookmark />}Save to playlist !</p>
                                </div>
                            </div>

                        </div>

                        {albumSongs.length === 0 ? (
                            <div className="mt-16 flex flex-col items-center gap-3 text-center">
                                <p className="text-xl text-gray-300">This Album is empty.</p>
                                <button
                                    onClick={() => navigate("/")}
                                    className="rounded-full bg-[#1DB954] px-5 py-2 font-semibold text-black hover:bg-[#1ED760]"
                                >
                                    Find songs
                                </button>
                            </div>
                        ) : (
                            <div className="mt-6">
                                <h1 className="my-2 text-xl font-bold">More From {album.title} Album</h1>
                                <SongTable albumSongs={albumSongs} />
                            </div>
                        )}
                    </>
                ) : (
                    <p>No Album Found!</p>
                )}
            </div >
        </Layout >
    )
}

export default Album
