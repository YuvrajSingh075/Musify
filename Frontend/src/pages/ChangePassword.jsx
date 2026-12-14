import { useState } from "react"
import { UserData } from "../context/User"
import logo from "../assets/musify-logo.svg"
import { FaArrowLeft } from "react-icons/fa"
import { Link, useLocation, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"


const ChangePassword = () => {
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const { state } = useLocation()
    const email = state?.email
    const otp = state?.otp
    const { changePassword, btnLoading } = UserData()
    const navigate = useNavigate()

    const submitHandler = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match")
            return
        }

        if (!email || !otp) {
            toast.error("Please verify your OTP again")
            navigate("/sendOtp")
            return
        }

        changePassword(email, otp, password, navigate)
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-8">
            <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full">
                <div className="flex justify-center items-center"><img className="w-18" src={logo} alt="" /></div>
                <h2 className="text-3xl font-semibold text-center mb-1">
                    Set a new password
                </h2>
                <p className="text-sm text-gray-300 text-center">Create a new passwor. Ensure it differs form previous ones for security</p>

                <form className="mt-8" onSubmit={submitHandler}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Password
                        </label>
                        <input type="password"
                            minLength={6}
                            placeholder="Enter new password"
                            className="auth-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Confirm Password
                        </label>
                        <input type="password"
                            minLength={6}
                            placeholder="confirm new password"
                            className="auth-input"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button disabled={btnLoading} className="auth-btn">
                        {btnLoading ? ("Please Wait...") : (<>Reset Password</>)}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/login" className="flex justify-center items-center gap-2 text-sm text-gray-400
                    hover:text-gray-300">
                       <FaArrowLeft/> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ChangePassword