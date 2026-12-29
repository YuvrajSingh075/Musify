import { Link, useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"
import { UserData } from "../context/User";
import { FaSearch, FaUser, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useEffect, useState } from "react";
import { SongData } from "../context/Song";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const { logoutUser } = UserData();
  const { searchCatelog, searchResults } = SongData()

  useEffect(() => {
    const timer = setTimeout(() => {
      searchCatelog(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, searchCatelog]);

  const openResult = (path) => {
    setQuery("");
    navigate(path);
  };

  return (
    <>
      <div className="flex w-full flex-wrap items-center justify-between gap-3 font-semibold">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Go back" onClick={() => navigate(-1)}>
            <img src={assets.arrow_left} className="w-7 rounded-2xl bg-black p-1" alt="" />
          </button>
          <button type="button" aria-label="Go forward" onClick={() => navigate(1)}>
            <img src={assets.arrow_right} className="w-7 rounded-2xl bg-black p-1" alt="" />
          </button>
        </div>
        <div className="relative flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-5">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-gray-600 bg-gray-800 px-4 py-2 text-sm font-normal sm:max-w-xs">
            <FaSearch className="shrink-0" />
            <input
              type="text"
              placeholder="Search songs, albums..."
              className="w-full min-w-0 bg-transparent outline-none"
              onChange={(e) => setQuery(e.target.value)}
              value={query}
            />
          </label>

          {query.trim() && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-xl bg-[#181818] p-3 shadow-lg">
              <p className="mb-2 text-xs uppercase text-gray-400">Songs</p>

              {searchResults.songs.map((song) => (
                <button
                  type="button"
                  key={song._id}
                  onClick={() => openResult(`/songs/${song._id}`)}
                  className="block w-full py-2 text-left text-sm text-white hover:text-[#1ED760]"
                >
                  {song.title} <span className="text-gray-400">— {song.singer}</span>
                </button>
              ))}

              <p className="mb-2 mt-3 text-xs uppercase text-gray-400">Albums</p>

              {searchResults.albums.map((album) => (
                <button
                  type="button"
                  key={album._id}
                  onClick={() => openResult(`/album/${album._id}`)}
                  className="block w-full py-2 text-left text-sm text-white hover:text-[#1ED760]"
                >
                  {album.title}
                </button>
              ))}

              {searchResults.songs.length === 0 &&
                searchResults.albums.length === 0 && (
                  <p className="py-2 text-sm text-gray-400">No results found</p>
                )}
            </div>
          )}

          <div className="relative shrink-0">
            <button
              type="button"
              aria-label="Open account menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full bg-white p-2 text-black"
            >
              <FaUser />
            </button>
            {isOpen && (
              <div className="absolute right-0 top-12 z-50 w-48 rounded-lg bg-[#181818] py-2 text-white shadow-lg">

                <Link to="/profile" className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-700">
                  <FaUserCircle />
                  Profile
                </Link>

                <hr className="border-gray-700 my-1" />

                <button onClick={logoutUser}
                  className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-gray-700">
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>
            )}
          </div>
        </div>
      </div>

    </>
  )
}

export default Navbar
