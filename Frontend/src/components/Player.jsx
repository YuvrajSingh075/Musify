import { useEffect, useRef, useState } from "react"
import { SongData } from "../context/Song"
import { GrChapterNext, GrChapterPrevious } from "react-icons/gr"
import { FaMusic, FaPause, FaPlay, FaVolumeDown, FaVolumeMute, FaVolumeUp } from "react-icons/fa"

const formatTime = (time = 0) => {
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes}:${String(seconds).padStart(2, "0")}`
}

const Player = () => {
  const {
    song,
    fetchSingleSong,
    selectedSong,
    isPlaying,
    setIsPlaying,
    songs,
    setSelectedSong,
  } = SongData()

  const audioRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)

  useEffect(() => {
    if (selectedSong) fetchSingleSong()
  }, [selectedSong])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || song?._id !== selectedSong) return

    if (isPlaying) {
      audio.play().catch((error) => console.log("Audio playback failed:", error))
    } else {
      audio.pause()
    }
  }, [isPlaying, song, selectedSong])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume, song])

  const changeSong = (direction) => {
    if (!songs.length) return

    const currentIndex = songs.findIndex((item) => item._id === selectedSong)
    if (currentIndex === -1) return

    const nextIndex = (currentIndex + direction + songs.length) % songs.length
    setSelectedSong(songs[nextIndex]._id)
    setIsPlaying(true)
    setCurrentTime(0)
    setDuration(0)
  }

  const handleSeek = (event) => {
    const time = Number(event.target.value)
    setCurrentTime(time)
    if (audioRef.current) audioRef.current.currentTime = time
  }

  const handleVolume = (event) => {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    if (audioRef.current) audioRef.current.volume = nextVolume
  }

  const hasSong = Boolean(song?._id && song._id === selectedSong)

  return (
    <footer className="w-full shrink-0 border-t border-[#29342d] bg-[#0b100d] px-3 text-white sm:px-5">
      {song?.audio?.url && (
        <audio
          ref={audioRef}
          src={song.audio.url}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => {
            setDuration(event.currentTarget.duration)
            setCurrentTime(0)
          }}
          onEnded={() => changeSong(1)}
        />
      )}

      <div className="grid min-h-[82px] grid-cols-[minmax(0,1fr)_minmax(170px,1.4fr)_minmax(110px,1fr)] items-center gap-3 sm:gap-5 max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-2">
        <div className="flex min-w-0 items-center gap-3">
          {hasSong && song.thumbnail?.url ? (
            <img
              className="h-11 w-11 shrink-0 rounded-md object-cover sm:h-12 sm:w-12"
              src={song.thumbnail.url}
              alt={`${song.title} cover`}
            />
          ) : (
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#18231b] text-[#1ED760] sm:h-12 sm:w-12">
              <FaMusic />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {hasSong ? song.title : "Choose a song to play"}
            </p>
            <p className="mt-0.5 truncate text-xs text-gray-400">
              {hasSong ? (song.singer || song.description || "Musify") : "Your music will appear here"}
            </p>
          </div>
        </div>

        <div className="grid min-w-0 justify-items-center gap-1.5">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => changeSong(-1)}
              disabled={!songs.length}
              aria-label="Previous song"
              className="rounded-full p-2 text-gray-300 transition hover:text-[#1ED760] disabled:opacity-40"
            >
              <GrChapterPrevious />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((playing) => !playing)}
              disabled={!hasSong}
              aria-label={isPlaying ? "Pause song" : "Play song"}
              className="grid h-9 w-9 place-items-center rounded-full bg-[#1DB954] text-[#111810] transition hover:bg-[#1ED760] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPlaying ? <FaPause size={13} /> : <FaPlay size={13} className="ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={() => changeSong(1)}
              disabled={!songs.length}
              aria-label="Next song"
              className="rounded-full p-2 text-gray-300 transition hover:text-[#1ED760] disabled:opacity-40"
            >
              <GrChapterNext />
            </button>
          </div>

          <div className="flex w-full min-w-0 items-center gap-2 text-[10px] text-gray-400">
            <span className="w-8 text-right tabular-nums">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              disabled={!hasSong || !duration}
              aria-label="Seek through song"
              className="h-1 min-w-0 flex-1 cursor-pointer accent-[#1DB954] disabled:cursor-not-allowed"
            />
            <span className="w-8 tabular-nums">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 max-sm:hidden">
          {volume === 0 ? <FaVolumeMute className="text-gray-400" /> : volume < 0.5 ? <FaVolumeDown className="text-gray-400" /> : <FaVolumeUp className="text-gray-400" />}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={handleVolume}
            aria-label="Volume"
            className="h-1 w-24 cursor-pointer accent-[#1DB954]"
          />
        </div>
      </div>
    </footer>
  )
}

export default Player
