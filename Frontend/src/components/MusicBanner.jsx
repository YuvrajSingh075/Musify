import { Link } from "react-router-dom"

const MusicBanner = () => {
    return (
        <section className="flex flex-col gap-8 my-8 rounded-3xl border border-white/10 bg-[#142019] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
                <p className="mb-3 text-sm font-bold tracking-widest text-[#1ED760]">
                    YOUR MUSIC. YOUR MOOD.
                </p>

                <h1 className="mb-3 text-3xl font-bold text-white sm:text-4xl">
                    Find the sound that feels like you.
                </h1>

                <p className="mb-6 text-gray-300">
                    Fresh tracks and favourites, all in one place.
                </p>

                <Link to="/playlist"
                    className="inline-block rounded-full bg-[#1ED760] px-5 py-3 font-semibold text-black hover:bg-[#1DB954] ">
                    Open your playlist →
                </Link>
            </div>


            <div className="flex h-40 w-40 shrink-0 items-center justify-center self-center rounded-full bg-gradient-to-br from-[#1ED760] to-[#1DB954] text-7xl text-black sm:h-44 sm:w-44 sm:self-auto">
                ♫
            </div>
        </section>
    )
}

export default MusicBanner
