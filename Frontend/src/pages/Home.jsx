import { useState } from "react"
import AlbumItem from "../components/AlbumItem"
import Footer from "../components/Footer"
import Layout from "../components/Layout"
import MusicBanner from "../components/MusicBanner"
import SongItem from "../components/SongItem"
import { SongData } from "../context/Song"

const CATEGORIES = ["All", "Trending", "Hindi", "Punjabi"]

const Home = () => {
  const { songs, albums } = SongData()
  const [category, setCategory] = useState("All")

  const visibleAlbums = category === "All"
    ? albums
    : albums.filter((e) => e.category === category)

  const sections = category === "All"
    ? [
        {
          title: "Trending now",
          subtitle: "The hottest tracks in India right now",
          items: songs.filter((e) => e.category === "Trending"),
        },
        {
          title: "Hindi hits",
          subtitle: "Bollywood melodies and indie favourites",
          items: songs.filter((e) => e.category === "Hindi"),
        },
        {
          title: "Punjabi beats",
          subtitle: "The new wave of Punjabi music",
          items: songs.filter((e) => e.category === "Punjabi"),
        },
        {
          title: "More from your library",
          subtitle: "Recently added tracks",
          items: songs.filter((e) => !e.category),
        },
      ].filter((section) => section.items.length > 0)
    : [
        {
          title: `${category} songs`,
          subtitle: "Pick a track and press play",
          items: songs.filter((e) => e.category === category),
        },
      ]

  return (
    <Layout>
      <MusicBanner />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              category === item
                ? "bg-[#1ED760] text-black"
                : "bg-white/10 text-gray-200 hover:bg-white/20"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <h1 className="mt-5 font-bold text-2xl">Featured albums</h1>
        <p className="text-sm mb-2 text-gray-300">Start with something you love</p>
        <div className="flex overflow-x-auto overflow-y-hidden pb-2">
          {visibleAlbums.map((e) => (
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

      {sections.map((section) => (
        <div className="mb-4" key={section.title}>
          <h1 className="mt-5 font-bold text-2xl">{section.title}</h1>
          <p className="text-sm mb-2 text-gray-300">{section.subtitle}</p>
          <div className="flex overflow-x-auto overflow-y-hidden pb-2">
            {section.items.map((e) => (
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
      ))}

      <Footer />
    </Layout>
  )
}

export default Home;
