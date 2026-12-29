import { FaBookmark, FaMusic, FaPlay, FaRegBookmark } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import { UserData } from "../context/User"
import { SongData } from "../context/Song"

const SongItem = ({ image, name, desc, id }) => {
  const navigate = useNavigate()

  const { addToPlayList, user } = UserData()

  const { setSelectedSong, setIsPlaying } = SongData()

  const saved = user.playlist?.includes(id) ?? false

  const savetoPlaylistHandler = (e) => {
    e.stopPropagation()
    addToPlayList(id)
  }

  return (

    <div onClick={() => navigate("/songs/" + id)}
      className="group min-w-45 p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]">
      <div className="relative w-40">

        {image ? (
          <img className="h-40 w-40 rounded object-cover" src={image} alt={name} />
        ) : (
          <div className="flex h-40 w-40 items-center justify-center rounded bg-[#18231b] text-5xl text-[#1DB954]">
            <FaMusic />
          </div>
        )}

        <button type="button" aria-label="Play song" className="absolute bottom-2 right-14 bg-[#1DB954] text-black p-3 
          rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          onClick={(e) => {
              e.stopPropagation();
            setSelectedSong(id);
            setIsPlaying(true);
          }}
        ><FaPlay /></button>

        <button type="button" aria-label="Play song" className="absolute bottom-2 right-2 bg-[#1DB954] text-black p-3 
          rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          onClick={savetoPlaylistHandler}
        > {saved ? <FaBookmark /> : <FaRegBookmark />}</button>
      </div>
      <p className="w-40 truncate font-bold mt-2 mb-1" title={name}>{name}</p>

      <p className="w-40 truncate text-slate-200 text-sm" title={desc}>{desc}</p>
    </div>
  )
}

export default SongItem 
