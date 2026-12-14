import { Link } from "react-router-dom"
import { assets } from "../assets/assets"

const Footer = () => {
  return (
    <footer className="mt-10 border-t border-[#29342d] py-6 text-sm text-gray-400">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <img
            src={assets.musify_logo}
            alt="Musify"
            className="h-8 w-8"
          />
          <span className="font-semibold text-white">Musify</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <p>Music for every mood.</p>

        <nav className="flex gap-4" aria-label="Footer navigation">
          <Link to="/" className="transition hover:text-[#1ED760]">
            Home
          </Link>
          <Link to="/playlist" className="transition hover:text-[#1ED760]">
            My Playlist
          </Link>
        </nav>
      </div>
    </footer>
  )
}

export default Footer