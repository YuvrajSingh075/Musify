import { FaMusic } from "react-icons/fa";
import { UserData } from "../context/User";

const PlayListCard = () => {
    const {user} = UserData()
  return (
    <div className="flex items-center px-3 py-2 rounded-lg shadow-md cursor-pointer
    hover:bg-[#ffffff26]">
        <div className="w-10 h-10 bg-gray-600 flex items-center justify-center rounded-md">
            <FaMusic className="text-white text-xl"/>
        </div>  
        <div className="ml-2">
            <h2>My Playlist</h2>
            <p className="text-gray-400 text-sm">
                PlayList • <span>{user.name}</span>
            </p>
        </div> 
    </div>
  )
}

export default PlayListCard
