import { Link, Navigate } from "react-router-dom";
import { UserData } from "../context/User"
import { SongData } from "../context/Song";
import { MdDelete } from "react-icons/md";
import { useState } from "react";
import Layout from "../components/Layout";
import { FaArrowLeft } from "react-icons/fa";
import SongTable from "../components/SongTable";

const Artist = () => {
  const { user } = UserData();
  const { albums, songs, addAlbum, loading, addSong, addThumnail, deleteSong } = SongData();

  if (user && user.role !== "artist") return <Navigate to="/" replace />

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [singer, setSinger] = useState("")
  const [album, setAlbum] = useState("")
  const [file, setFile] = useState(null)

  const fileChangeHandler = (e) => {
    const file = e.target.files[0]
    setFile(file);
  };

  const addAlbumHandler = (e) => {
    e.preventDefault();

    const formData = new FormData()

    formData.append("title", title)
    formData.append("description", description)
    formData.append("file", file)
    addAlbum(formData, setTitle, setDescription, setFile);
  }

  const addSongHandler = (e) => {
    e.preventDefault();

    const formData = new FormData()

    formData.append("title", title)
    formData.append("description", description)
    formData.append("singer", singer)
    formData.append("album", album)
    formData.append("audio", file)
    addSong(formData, setTitle, setDescription, setFile, setSinger, setAlbum);
  }

  const AddThumnailHandler = (id) => {

    const formData = new FormData()

    formData.append("file", file)

    addThumnail(id, formData, setFile)
  }

  const deleteSongHandler = (id) => {
    if (confirm("Are You Sure to delete Song")) {
      deleteSong(id)
    }
  }

  return (
    <Layout >
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        {/* <p className="text-[#1ED760] font-bold text-sm">CREATOR TOOLS</p> */}
        <h1 className="text-white text-3xl font-semibold py-2 px-4 rounded-full" >
          Artist studio
        </h1>

        <Link to="/" className="flex items-center gap-2 rounded-full border border-gray-700 bg-black px-4 py-2 font-semibold text-white">
          <FaArrowLeft /> Back to listening
        </Link>
      </div>


      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-5 p-4 sm:p-6 lg:flex-row lg:gap-8">

        {/* Add Album Form */}
        <form
          onSubmit={addAlbumHandler}
          className="flex min-w-0 flex-1 flex-col rounded-xl border border-gray-700 bg-[#181818] p-5 shadow-xl sm:p-6"
        >
          <h2 className="text-xl font-bold mb-4">
            Add an Album
          </h2>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Album title
            </label>
            <input
              type="text"
              placeholder="e.g. Midnight Stories"
              className="auth-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <input
              type="text"
              placeholder="A short note about the album"
              className="auth-input "
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Cover image
            </label>

            <label className="auth-input border-dashed cursor-pointer flex items-center justify-start">
              + Choose image file

              <input
                type="file"
                accept="image/*"
                onChange={fileChangeHandler}
                required
                hidden
              />
            </label>
          </div>

          <button
            disabled={loading}
            className="auth-btn mt-auto"
          >
            {loading ? "Please Wait..." : "Create Album"}
          </button>
        </form>

        {/* Upload Song Form */}
        <form
          onSubmit={addSongHandler}
          className="flex min-w-0 flex-1 flex-col rounded-xl border border-gray-700 bg-[#181818] p-5 shadow-xl sm:p-6"
        >
          <h2 className="text-xl font-bold mb-4">
            Upload a Song
          </h2>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Song title
            </label>
            <input
              type="text"
              placeholder="Title track"
              className="auth-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <input
              type="text"
              placeholder="A short note about the album"
              className="auth-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Artist name
            </label>
            <input
              type="text"
              placeholder="Artist name"
              className="auth-input"
              value={singer}
              onChange={(e) => setSinger(e.target.value)}
              required
            />
          </div>

          <label className="block text-sm font-medium mb-1">
            Choose Album
          </label>
          <select
            className="auth-input mb-4"
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
            required
          >
            <option value="">Choose an Album</option>
            {albums.map((e) => (
              <option value={e._id} key={e._id}>
                {e.title}
              </option>
            ))}
          </select>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Add Audio
            </label>
            <label className="auth-input border-dashed cursor-pointer flex items-center justify-start">
              + Choose audio file
              <input
                type="file"
                accept="audio/*"
                onChange={fileChangeHandler}
                required
                hidden
              />
            </label>
          </div>

          <button
            disabled={loading}
            className="auth-btn mt-auto"
          >
            {loading ? "Please Wait..." : "Add Song"}
          </button>
        </form>

      </div>

      {/* <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Added Songs</h3>
        <div className="flex justify-center md:justify-start gap-2 items-center flex-wrap">
          {songs && songs.map((e) => (
            <div key={e._id} className="bg-[#181818] p-4 rounded-lg shadow-md">
              {
                e.thumbnail ? (<img src={e.thumbnail.url} className="mr-1 w-52 h-52"
                />
                ) : (
                  <div className="flex flex-col justify-center items gap-2">
                    <input type="file" onChange={fileChangeHandler} />
                    <button onClick={() => AddThumnailHandler(e._id)} className="bg-[#1DB954] text-black px-2 rounded">Add Thumbnail</button>
                  </div>
                )}
              <h4 className="text-lg font-bold ">{e.title}</h4>
              <h4 className="text-sm text-gray-500">{e.singer}</h4>
              <h4 className="text-lg text-gray-500">{e.description}</h4>

              <button onClick={() => deleteSongHandler(e._id)} className="px-3 py-1 bg-red-500 text-white rounded-md">
                <MdDelete />
              </button>
            </div>
          ))}
        </div>
      </div> */}

      <div className="m-2 mt-6 min-w-0">
        <h1 className="text-3xl font-semibold m-0.5">Your releases</h1>
        <p className="text-gray-500 mb-2">Recently added tracks</p>
        <SongTable />
      </div>

    </Layout>
  )
}

export default Artist
