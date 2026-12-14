import { useState } from "react"
import { UserData } from "../context/User"
import logo from "../assets/musify-logo.svg"
import { FaArrowLeft } from "react-icons/fa"
import { Link, useNavigate } from "react-router-dom"


const SendOtp = () => {
    const [email, setEmail] = useState("")
    const {sendOtp, btnLoading } = UserData()
    const navigate = useNavigate()

    const submitHandler = (e) =>{
        e.preventDefault();

        sendOtp(email, navigate)
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-8">
            <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full">
                <div className="flex justify-center items-center"><img className="w-18" src={logo} alt="" /></div>
                <h2 className="text-3xl font-semibold text-center mb-1">
                    Forgot Password
                </h2>
                <p className="text-sm text-gray-300 text-center">Please enter your email to reset password</p>

                <form className="mt-8" onSubmit={submitHandler}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Email
                        </label>
                        <input type="email"
                            placeholder="Enter email..."
                            className="auth-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <button disabled={btnLoading} className="auth-btn">
                        {btnLoading ? ("Please Wait...") : (<>Recover Password </>)}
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

export default SendOtp