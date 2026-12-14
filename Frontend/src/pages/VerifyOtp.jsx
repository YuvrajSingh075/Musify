import { useRef, useState } from "react"
import { UserData } from "../context/User"
import logo from "../assets/musify-logo.svg"
import { FaArrowLeft } from "react-icons/fa"
import { Link, useLocation, useNavigate } from "react-router-dom"


const VerifyOtp = () => {
    const { state } = useLocation();
    const email = state?.email;
    const navigate = useNavigate()
    const { verifyOtp, btnLoading } = UserData()
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);

    const inputs = useRef([]);

    const handleOtpChange = (e, index) => {
        const digit = e.target.value.replace(/\D/g, "").slice(-1);
        const updatedOtp = [...otp];
        updatedOtp[index] = digit;
        setOtp(updatedOtp);

        if (digit && index < 5) inputs.current[index + 1].focus();
    };

    const submitHandler = (e) => {
        e.preventDefault();
        verifyOtp(email, otp.join(""), navigate);
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-8">
            <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full">
                <div className="flex justify-center items-center"><img className="w-18" src={logo} alt="" /></div>
                <h2 className="text-3xl font-semibold text-center mb-1">
                    Forgot <span className="text-[#1DB954]">OTP</span>
                </h2>
                <p className="text-sm text-gray-300 text-center">We've sent a 6-digit code on your Email</p>

                <form className="mt-8 " onSubmit={submitHandler}>
                    <div className="flex gap-2.5 justify-center items-center mb-5">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                className="auth-otp"
                                value={digit}
                                maxLength={1}
                                inputMode="numeric"
                                ref={(el) => (inputs.current[index] = el)}
                                onChange={(e) => handleOtpChange(e, index)}
                                required
                            />
                        ))}
                    </div>
                    <button disabled={btnLoading || !email} className="auth-btn">
                        {btnLoading ? ("Please Wait...") : (<>Verify OTP</>)}
                    </button>
                </form>

                {!email && (
                    <p className="mt-4 text-center text-sm text-red-400">
                        Email is missing. <Link to="/sendOtp" className="underline">Request a new OTP</Link>
                    </p>
                )}

                <div className="text-center mt-6">
                    <Link to="/login" className="flex justify-center items-center gap-2 text-sm text-gray-400
                    hover:text-gray-300">
                        <FaArrowLeft /> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default VerifyOtp