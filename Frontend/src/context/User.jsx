import axios from "axios";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";


const UserContext = createContext()

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState([])
    const [isAuth, setIsAuth] = useState(false)
    const [btnLoading, setBtnLoading] = useState(false)
    const [loading, setLoading] = useState(true)
    const profileCheckStarted = useRef(false)

    async function registerUser(name, email, password, role, navigate) {
        setBtnLoading(true);
        try {
            const { data } = await axios.post("/api/auth/register", {
                name,
                email,
                password,
                role
            });
            toast.success(data.message)
            setUser(data.user)
            setIsAuth(true)
            setBtnLoading(false)
            navigate("/")

        } catch (error) {
            toast.error(error.response.data.message)
            setBtnLoading(false)
        }
    }

    async function loginUser(email, password, navigate) {
        setBtnLoading(true);
        try {
            const { data } = await axios.post("/api/auth/login", {
                email,
                password,
            });
            toast.success(data.message)
            setUser(data.user)
            setIsAuth(true)
            setBtnLoading(false)
            navigate(data.user.role === "artist" ? "/artist" : "/")

        } catch (error) {
            toast.error(error.response.data.message)
            setBtnLoading(false)
        }
    }

    async function fetchUser() {
        try {
            const { data } = await axios.get("/api/auth/profile")

            setUser(data.user)
            setIsAuth(true)
            setLoading(false)

        } catch (error) {
            console.log(error)
            setIsAuth(false)
            setLoading(false)
        }
    }

    async function logoutUser() {
        try {
            const { data } = await axios.get("/api/auth/logout")

            window.location.reload();
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    async function sendOtp(email, navigate) {
        setBtnLoading(true)
        try {
            const { data } = await axios.post("/api/auth/sendOtp", {
                email,
            })

            toast.success(data.message)
            navigate("/verifyOtp", { state: { email } });
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to send OTP. Please try again.")
        } finally {
            setBtnLoading(false)
        }
    }

    async function verifyOtp(email, otp, navigate) {
        setBtnLoading(true)
        try {
            const { data } = await axios.post("/api/auth/verifyOtp", {
                email,
                otp,
            })
            toast.success(data.message)
            navigate("/changePassword", { state: { email, otp } });

        } catch (error) {
            toast.error(error.response?.data?.message || "OTP verification failed")
        } finally {
            setBtnLoading(false)
        }
    }

    async function changePassword(email, otp, password, navigate) {
        setBtnLoading(true)
        try {
            const { data } = await axios.post("/api/auth/changePassword", {
                email,
                otp,
                newPassword: password,
            })
            toast.success(data.message)
            navigate("/login")
        } catch (error) {
            toast.error(error.response?.data?.message || "Forgot Password can't Reset.")
        } finally {
            setBtnLoading(false)
        }
    }

    async function addToPlayList(id) {
        try {
            const { data } = await axios.post("/api/auth/song/" + id)

            setUser((currentUser) => ({
                ...currentUser,
                playlist: data.playlist,
            }))
            toast.success(data.message)
            return true
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to update playlist")
            return false
        }
    }

    useEffect(() => {
        if (profileCheckStarted.current) return;
        profileCheckStarted.current = true;
        fetchUser()
    }, [])

    return <UserContext.Provider value={{
        registerUser,
        user,
        isAuth,
        btnLoading,
        loading,
        loginUser,
        logoutUser,
        addToPlayList,
        sendOtp,
        verifyOtp,
        changePassword,
    }}>
        {children}
        <Toaster />
    </UserContext.Provider>
}

export const UserData = () => useContext(UserContext)
