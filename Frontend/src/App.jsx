import Home from "./pages/Home"
import Login from "./pages/Login"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Register from "./pages/Register"
import { UserData } from "./context/User"
import Loading from "./components/Loading"
import Artist from "./pages/Artist"
import PlayList from "./pages/PlayList"
import Song from "./pages/Song"
import Album from "./pages/Album"
import Profile from "./pages/Profile"
import SendOtp from "./pages/SendOtp"
import VerifyOpt  from "./pages/VerifyOtp"
import ChangePassword from "./pages/ChangePassword"

const App = () => {
  const { loading, user, isAuth } = UserData()
  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={isAuth ? <Home /> : <Login />} />
            <Route path="/playlist" element={isAuth ? <PlayList user={user} /> : <Login />} />
            <Route path="/songs/:id" element={isAuth ? <Song /> : <Login />} />
            <Route path="/album/:id" element={isAuth ? <Album /> : <Login />} />
            <Route path="/profile" element={isAuth ? <Profile /> : <Login />} />
            <Route path="/artist" element={isAuth ? <Artist /> : <Login />} />
            <Route path="/login" element={isAuth ? <Home /> : <Login />} />
            <Route path="/register" element={isAuth ? <Home /> : <Register />} />
            <Route path="/sendOtp" element={isAuth ? <Home /> : <SendOtp />} />
            <Route path="/verifyOtp" element={isAuth ? <Home /> : <VerifyOpt />} />
            <Route path="/changePassword" element={isAuth ? <Home /> : <ChangePassword />} />
            </Routes>
        </BrowserRouter>
      )}
    </>
  )
}

export default App
