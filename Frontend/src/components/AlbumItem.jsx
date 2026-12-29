import { FaMusic } from "react-icons/fa"
import { useNavigate } from "react-router-dom"

const AlbumItem = ({ image, name, desc, id }) => {
  const navigate = useNavigate()
  return (
    <div onClick={() => navigate("/album/" + id)}
      className="min-w-45 p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]">

      {image ? (
        <img src={image} alt={name} className="h-40 w-40 rounded object-cover" />
      ) : (
        <div className="flex h-40 w-40 items-center justify-center rounded bg-[#18231b] text-5xl text-[#1DB954]">
          <FaMusic />
        </div>
      )}

      <p className="w-40 truncate font-bold mt-2 mb-1" title={name}>{name}</p>

      <p className="w-40 truncate text-slate-200 text-sm" title={desc}>{desc}</p>
    </div>
  )
}

export default AlbumItem
