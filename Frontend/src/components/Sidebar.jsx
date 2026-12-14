import { Link, useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"
import PlayListCard from "./PlayListCard"
import { UserData } from "../context/User"
import { FaHome } from "react-icons/fa"
import { GrUserAdmin } from "react-icons/gr"

const Sidebar = () => {
  const navigate = useNavigate()
  const { user } = UserData();
  return (
    <>
      <aside className="hidden h-full w-60 shrink-0 flex-col gap-2 p-2 text-white lg:flex">
        <div className="rounded bg-[#121212] p-4">
          <div className="mb-5 flex items-center gap-3">
            <img src={assets.musify_logo} className="w-10" alt="Musify logo" />
            <p className="text-xl font-bold">Musify</p>
          </div>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left font-semibold hover:bg-[#ffffff1a]"
            onClick={() => navigate("/")}
          >
            <FaHome /> Home
          </button>

          {user?.role === "artist" && (
            <button
              type="button"
              className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left font-semibold hover:bg-[#ffffff1a]"
              onClick={() => navigate("/artist")}
            >
              <GrUserAdmin /> Artist Studio
            </button>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto rounded bg-[#121212]">
          <div className="flex gap-1 items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <img src={assets.stack_icon} className="w-7" alt="" />
              <p className="font-semibold">Your Library</p>
            </div>
            <div className="flex items-center gap-2">
              <img src={assets.arrow_icon} className="w-5" alt="" />
              <img src={assets.plus_icon} className="w-5" alt="" />
            </div>
          </div>

          <Link to="/playlist" className="block">
            <PlayListCard />
          </Link>

          <div className="m-2 mt-4 flex flex-col items-start gap-2 rounded bg-[#181818] p-4">
            <h2 className="font-semibold">Let's find some podcasts to follow</h2>
            <p className="text-sm font-light text-gray-300">We'll keep you updated on new episodes.</p>
            <a href="https://open.spotify.com/genre/podcasts-page" className="mt-2 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
              Browse Podcasts
            </a>
          </div>
        </div>
      </aside>

      <nav className="flex shrink-0 gap-2 overflow-x-auto bg-[#121212] p-2 text-white lg:hidden" aria-label="Main navigation">
        <button type="button" onClick={() => navigate("/")} className="whitespace-nowrap rounded-full bg-[#1DB954] px-4 py-2 text-sm font-semibold text-black">
          Home
        </button>
        <button type="button" onClick={() => navigate("/playlist")} className="whitespace-nowrap rounded-full bg-[#242a26] px-4 py-2 text-sm">
          My Playlist
        </button>
        {user?.role === "artist" && (
          <button type="button" onClick={() => navigate("/artist")} className="whitespace-nowrap rounded-full bg-[#242a26] px-4 py-2 text-sm">
            Artist Studio
          </button>
        )}
      </nav>
    </>
  )
}

export default Sidebar
