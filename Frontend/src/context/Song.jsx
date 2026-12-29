import axios from "axios";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { UserData } from "./User";

const SongContext = createContext();

export const SongProvider = ({ children }) => {
    const [songs, setSongs] = useState([])
    const [loading, setLoading] = useState(false)
    const [songLoading, setSongLoading] = useState([])

    const [selectedSong, setSelectedSong] = useState(null)
    const [isPlaying, setIsPlaying] = useState(false)

    const [album, setAlbum] = useState(null)
    const [albumSongs, setAlbumSongs] = useState([])

    const [searchResults, setSearchResults] = useState({
        songs: [],
        albums: [],
    });
    const searchRequest = useRef(0);

    const { isAuth } = UserData()

    async function fetchSongs() {
        try {
            const { data } = await axios.get("/api/song/all");

            setSongs(data.songs)
        } catch (error) {
            console.log(error)
        }
    }

    const [song, setSong] = useState([])

    async function fetchSingleSong() {
        try {
            const { data } = await axios.get(`/api/song/single/${selectedSong}`)
            console.log(data)

            setSong(data.song)
        } catch (error) {
            console.log(error)
        }
    }

    async function addAlbum(formData, setTitle, setDescription, setFile) {
        setLoading(true)
        try {
            const { data } = await axios.post("/api/song/album/new", formData)

            toast.success(data.message)
            setLoading(false)
            fetchAlbum();
            setTitle("");
            setDescription("");
            setFile(null);
        } catch (error) {
            toast.error(error.response.data.message)
            setLoading(false)
        }
    }

    async function addSong(formData, setTitle, setDescription, setFile, setSinger, setAlbum) {
        setLoading(true)
        try {
            const { data } = await axios.post("/api/song/new", formData)

            toast.success(data.message)
            setLoading(false)
            fetchSongs();
            setTitle("");
            setDescription("");
            setFile(null);
            setSinger("");
            setAlbum("");
        } catch (error) {
            toast.error(error.response.data.message)
            setLoading(false)
        }
    }

    async function addThumnail(id, formData, setFile) {
        setLoading(true)
        try {
            const { data } = await axios.post("/api/song/" + id, formData)

            toast.success(data.message)
            setLoading(false)
            fetchSongs();
            setFile(null);
        } catch (error) {
            toast.error(error.response.data.message)
            setLoading(false)
        }
    }

    const [albums, setAlbums] = useState([])

    async function fetchAlbum() {
        try {
            const { data } = await axios.get("/api/song/album/all")

            setAlbums(data.albums);
        } catch (error) {
            console.log(error)
        }
    }

    async function deleteSong() {
        try {
            const { data } = await axios.delete("/api/song/" + id)

            toast.success(data.message)
            fetchSongs();
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    const searchCatelog = useCallback(async (query) => {
        const q = query.trim();
        const requestId = ++searchRequest.current;

        if (!q) {
            setSearchResults({ songs: [], albums: [] });
            return;
        }

        setSearchResults({ songs: [], albums: [] });

        try {
            const { data } = await axios.get("/api/search", {
                params: { q },
            });

            if (requestId === searchRequest.current) {
                setSearchResults({
                    songs: data.songs,
                    albums: data.albums,
                });
            }
        } catch (error) {
            if (requestId === searchRequest.current) {
                console.error("Search failed:", error.response?.data || error.message);
            }
        }
    }, []);

    const fetchSingleAlbum = useCallback(async (albumId) => {
        try {
            const { data } = await axios.get(`/api/song/album/${albumId}`)

            setAlbum(data.album)
            setAlbumSongs(data.songs)
        } catch (error) {
            console.log(error)
        }
    }, [])


    useEffect(() => {
        if (!isAuth) {
            setSongs([]);
            setAlbums([]);
            setSong([]);
            setAlbum(null);
            setAlbumSongs([]);
            return;
        }
        fetchSongs();
        fetchAlbum();
    }, [isAuth])

    return <SongContext.Provider value={{
        albums,
        songs,
        song,
        addAlbum,
        loading,
        songLoading,
        addSong,
        addThumnail,
        deleteSong,
        fetchSingleSong,
        setSelectedSong,
        isPlaying,
        setIsPlaying,
        selectedSong,
        fetchSingleAlbum,
        albumSongs,
        album,
        searchCatelog,
        searchResults,
    }}>{children}</SongContext.Provider>
}

export const SongData = () => useContext(SongContext);
