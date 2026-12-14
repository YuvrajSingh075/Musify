import AlbumItem from "../components/AlbumItem"
import Footer from "../components/Footer"
import Layout from "../components/Layout"
import MusicBanner from "../components/MusicBanner"
import SongItem from "../components/SongItem"
import { SongData } from "../context/Song"

const Home = () => {
  const { songs, albums } = SongData()

  return (
    <Layout>
      <MusicBanner />
      <div className="mb-4">
        <h1 className="mt-5 font-bold text-2xl">Featured albums</h1>
        <p className="text-sm mb-2 text-gray-300" >Start with something you love</p>
        <div className="flex overflow-x-auto overflow-y-hidden pb-2">
          {albums.map((e) => (
            <AlbumItem
              key={e._id}
              image={e.thumbnail?.url}
              name={e.title}
              desc={e.description}
              id={e._id}
            />
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h1 className="mt-5 font-bold text-2xl">Today's biggest hits</h1>
        <p className="text-sm mb-2 text-gray-300" >Listeners are playing these</p>

        <div className="flex overflow-x-auto overflow-y-hidden pb-2">
          {songs.map((e) => (
            <SongItem
              key={e._id}
              image={e.thumbnail?.url}
              name={e.title}
              desc={e.description}
              id={e._id}
            />
          ))}
        </div>
      </div>

      <Footer />
    </Layout>
  )
}

export default Home;
