import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import TryCatch from "../utils/tryCatch.js";
import generateToken from "../utils/generateToken.js";
import nodemailer from "nodemailer";

let transporter = nodemailer.createTransport({  // Nodemailer transporter
    service: "gmail",
    auth: {
        user: process.env.Email,
        pass: process.env.Email_Password,
    }
})

export const userRegister = TryCatch(async (req, res) => {
    const { name, email, password, role } = req.body;

    const isExists = await userModel.findOne({
        email: email
    })

    if (isExists) {
        return res.status(422).json({
            message: "User Already exists with this email."
        })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        name,
        email,
        password: hashPassword,
        role
    })

    generateToken(user._id, res);

    const mailOption = {
        from: process.env.Email,
        to: user.email,
        subject: "Welcome to Musify!",
        text: `Hi ${user.name},

        Welcome to Musify! Your account is ready, and we're glad you're here.

        Discover music, explore albums, and build a playlist that's yours. We hope Musify makes every listening session a little better.

        Enjoy the music!
        The Musify Team`,
    };

    transporter.sendMail(mailOption)
        .catch((error) => {
            console.error("Welcome email delivery failed:", error);
        });

    return res.status(201).json({
        message: "User Register Successfully",
        user
    })

})

export const userLogin = TryCatch(async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({
        email: email
    })

    if (!user) {
        return res.status(422).json({
            message: "Invaid user, please register"
        })
    }

    const comparePassword = await bcrypt.compare(password, user.password);

    if (!comparePassword) {
        return res.status(400).json({
            message: "Unauthorized, Invalid Credential"
        })
    }

    generateToken(user._id, res);

    return res.status(201).json({
        message: "User logged in Successfully",
        user
    })
})

export const userProfile = TryCatch(async (req, res) => {
    const user = await userModel.findById(req.user._id);

    res.status(200).json({
        message: "User Profile fetch Successfully",
        user
    })
})

export const userLogout = TryCatch(async (req, res) => {
    // const token = req.cookie.token || req.headers.authorization?.split(" ")[1]
    res.cookie("token", " ", { maxAge: 0 })

    res.status(200).json({
        message: "User logout Successfully"
    })
})

export const saveToPlaylist = TryCatch(async (req, res) => {
    const user = await userModel.findById(req.user._id)
    const songId = req.params.id

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        })
    }

    const index = user.playlist.indexOf(songId)

    if (index !== -1) {
        user.playlist.splice(index, 1)
        await user.save()

        return res.status(200).json({
            message: "Song removed from playlist",
            playlist: user.playlist
        })
    }

    user.playlist.push(songId)
    await user.save()

    return res.status(201).json({
        message: "Song added to playlist",
        playlist: user.playlist
    })
})

export const sendMail = TryCatch(async (req, res) => {
    const { receiver } = req.body;

    let link = "www.google.com"

    const mailOption = {
        from: process.env.Email,
        to: receiver,
        subject: "Welcome Email",
        // text: `Welcome to Musify, Hope You like it ${receiver} and Enjoy with your Fav muisc`,
        html: `<div>
            <h2>Welcome on musify 🎶</h2>
            <p>We' re excited to have you on board.</p>
            <a href="${link}" style='
            display:inline-block;
            padding:10px 20px;
            background: #007BFF;
            color: #fff;
            text-decoration: bone
            border-radius: 5px'>
                Verify Email
            </a> 
        </div>`,
        attachments: [
            {
                __filename: "Yuvraj-Resume.pdf",
                path: "backend\\Yuvraj-Resume.pdf"
            }
        ]
    }

    let mailSend = await transporter.sendMail(mailOption);

    return res.status(200).json({
        message: "Message Sent Successfully"
    })
})

// Generate OPT Function-
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send OPT To User Function For Forgot Password-
export const sendOtp = TryCatch(async (req, res) => {
    const { email } = req.body;

    const user = await userModel.findOne({
        email: email,
    })

    if (!user) {
        return res.status(404).json({
            message: "Unauthorized, User does not exists",
            status: "failure"
        })
    }

    let otp = generateOTP();
    user.resetOtp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 min expiry

    await user.save();

    const mailOption = {
        from: process.env.Email,
        to: user.email,
        subject: "Reset Password OTP",
        text: `Your OTP for Reset Password is ${otp}, do not share to anyone`
    }

    transporter.sendMail(mailOption)
        .catch((error) => {
            console.error("Welcome email delivery failed:", error);
        });

    return res.status(200).json({
        message: "Reset Password OPT Succesfully sent to user's email."
    })
})

export const verifyOtp = TryCatch(async (req, res) => {
    const { email, otp } = req.body;
    const user = await userModel.findOne({ email });

    if (!user || !/^\d{6}$/.test(String(otp)) || user.resetOtp !== String(otp)) {
        return res.status(400).json({
            message: "Invalid OTP"
        })
    }

    if (!user.otpExpiry || user.otpExpiry.getTime() <= Date.now()) {
        return res.status(400).json({
            message: "OTP expired"
        })
    }

    res.status(200).json({
        message: "OTP Sucessfully Verified."
    })

})

export const changePassword = TryCatch(async (req, res) => {
    const { email, otp, newPassword } = req.body;

    const user = await userModel.findOne({ email })

    if (!user || !/^\d{6}$/.test(String(otp)) || user.resetOtp !== String(otp)) {
        return res.status(400).json({
            message: "Invalid OTP"
        })
    }

    if (!user.otpExpiry || user.otpExpiry.getTime() <= Date.now()) {
        return res.status(400).json({
            message: "OTP expired"
        })
    }

    if (typeof newPassword !== "string" || newPassword.length < 6) {
        return res.status(400).json({
            message: "Password must be at least 6 characters long"
        })
    }

    const hashPassword = await bcrypt.hash(newPassword, 10)

    user.password = hashPassword;
    user.resetOtp = null;
    user.otpExpiry = null;

    await user.save();

    return res.status(200).json({
        message: "Password reset Successfully."
    })
})


// export const ChangePasssword = TryCatch(async (req, res) => {
//     const {id} = useParams();
//     const user = await userModel.findById(req.user._id);

//     if (!user) {
//         return res.status(404).json({
//             message: "User not found"
//         })
//     }

//     const ChangePasss = userModel.findByIdAndUpdate({_id : id}, )

// })
