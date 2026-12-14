import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaBookmark, FaMusic, FaPlay, FaRegBookmark } from "react-icons/fa"
import Layout from "../components/Layout"
import { SongData } from "../context/Song"
import { UserData } from "../context/User"

const PlayList = () => {
  const { songs, setSelectedSong, setIsPlaying } = SongData()
  const { user, addToPlayList } = UserData()
  const [myPlaylist, setMyPlaylist] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (Array.isArray(user.playlist)) {
      const savedSongs = songs.filter((song) =>
        user.playlist.includes(String(song._id))
      )
      setMyPlaylist(savedSongs)
    }
  }, [songs, user])

  const playSong = (songId) => {
    setSelectedSong(songId)
    setIsPlaying(true)
  }

  return (
    <Layout>
      <div className="pb-8">
        <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:items-end">
          {myPlaylist[0]?.thumbnail?.url ? (
            <img
              src={myPlaylist[0].thumbnail.url}
              alt="Playlist cover"
              className="h-48 w-48 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-48 w-48 items-center justify-center rounded-lg bg-[#18231b] text-5xl text-[#1DB954]">
              <FaMusic />
            </div>
          )}

          <div className="sm:text-left text-center mb-6 ">
            <p className="text-sm text-gray-400">Playlist</p>
            <h1 className="my-2 text-2xl font-bold sm:text-5xl">
              {user.name ? `${user.name}'s Playlist` : "My Playlist"}
            </h1>
            <p className="text-gray-300">Your favourite songs</p>
            <p className="mt-3 text-sm text-gray-400">
              {myPlaylist.length} songs
            </p>
          </div>
        </div>

        <h1 className="mt-6 text-xl font-bold">More From Your Playlist</h1>

        {myPlaylist.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-xl text-gray-300">Your playlist is empty.</p>
            <button
              onClick={() => navigate("/")}
              className="rounded-full bg-[#1DB954] px-5 py-2 font-semibold text-black hover:bg-[#1ED760]"
            >
              Find songs
            </button>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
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
                {myPlaylist.map((song, index) => {
                  const isSaved = user.playlist?.includes(String(song._id)) ?? false

                  return (
                    <tr
                      key={song._id}
                      className="text-gray-300 hover:bg-white/10"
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
                            <div className="flex h-12 w-12 items-center justify-center rounded bg-[#18231b] text-[#1DB954]">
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
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => addToPlayList(song._id)}
                            aria-label="Remove song from playlist"
                            className="p-2 text-[#1ED760]"
                          >
                            {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                          </button>
                          <button
                            onClick={() => playSong(song._id)}
                            aria-label={`Play ${song.title}`}
                            className="p-2 text-white hover:text-[#1ED760]"
                          >
                            <FaPlay />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default PlayList
