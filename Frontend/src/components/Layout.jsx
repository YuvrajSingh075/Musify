import Navbar from "./Navbar"
import Player from "./Player"
import Sidebar from "./Sidebar"

const Layout = ({children}) => {
  return (
    <div className="flex h-dvh min-h-125 flex-col overflow-hidden">
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <Sidebar />

        <div className="m-2 min-h-0 min-w-0 flex-1 overflow-auto rounded bg-[#121212] px-4 pt-4 text-white sm:px-6">
            <Navbar />
              {children}
        </div>
      </div>
      <Player />
    </div>
  )
}

export default Layout
