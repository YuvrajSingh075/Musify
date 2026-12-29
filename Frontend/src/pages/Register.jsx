import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { UserData } from "../context/User";
import logo from "../assets/musify-logo.svg"
import { FaArrowRight } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi"


const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("user")
    const [showPassword, setShowPassword] = useState(false);


    const { registerUser, btnLoading } = UserData()
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault()

        registerUser(name, email, password, role, navigate)
    }
    return (
        <div>
            <div className="flex min-h-screen items-center justify-center px-4 py-8">
                <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full">

                    <div className="flex justify-center items-center"><img className="w-18" src={logo} alt="" /></div>
                    <h2 className="text-3xl font-semibold text-center mb-8">
                        Register to Musify
                    </h2>

                    <form className="mt-8" onSubmit={submitHandler}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">
                                Full Name
                            </label>
                            <input type="text"
                                placeholder="Full Name"
                                className="auth-input"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">
                                Email or Username
                            </label>
                            <input type="email"
                                placeholder="Email"
                                className="auth-input"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4 relative">
                            <label className="block text-sm font-medium mb-1">
                                Password
                            </label>
                            <input type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                className="auth-input"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button type="button"
                                onClick={() => setShowPassword(pre => !pre)}
                                className="absolute right-3 top-1/2 translate-y-1"
                            >
                                {showPassword ? (
                                    <FiEyeOff />
                                ) : (
                                    <FiEye />
                                )}
                            </button>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">
                                Role
                            </label>
                            <select
                                className="auth-input"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                required
                            >
                                <option value="user">Listener</option>
                                <option value="artist">Artist</option>
                            </select>
                        </div>

                        <button disabled={btnLoading} className="auth-btn">
                            {btnLoading ? "Please Wait..." : <>Register <FaArrowRight /></>}
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <Link to="/login" className="text-sm text-gray-400
                    hover:text-gray-300">
                            Already Have account? <span className="text-[#1ED760]">Login</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register
