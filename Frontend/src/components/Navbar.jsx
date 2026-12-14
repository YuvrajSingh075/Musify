import { Link, useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"
import { UserData } from "../context/User";
import { FaSearch, FaUser, FaUserCircle, FaSignOutAlt, FaLock } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false)
  const {logoutUser} = UserData();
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
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-5">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-gray-600 bg-gray-800 px-4 py-2 text-sm font-normal sm:max-w-xs">
            <FaSearch className="shrink-0" />
            <input
              type="text"
              placeholder="Search songs, artists..."
              className="w-full min-w-0 bg-transparent outline-none"
            />
          </label>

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

                  <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-700">
                    <FaLock />
                    Change Password
                  </button>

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
