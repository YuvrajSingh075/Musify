import { Link } from "react-router-dom"
import Layout from "../components/Layout"
import { UserData } from "../context/User"
import { FaMusic } from "react-icons/fa"

const profile = () => {
    const { user, logoutUser } = UserData()
    return (
        <Layout>
            <div className="mt-6">
                <h1 className="text-3xl font-bold">Your profile</h1>
                <p className="text-sm mt-2 text-gray-300">Manage your account and get back to your music.</p>

                <section className="my-8 flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#142019] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div className="flex min-w-0 flex-wrap items-center gap-4 sm:gap-6">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1ED760] to-[#1DB954] text-5xl text-black sm:h-32 sm:w-32 sm:text-7xl">
                            {user.name?.[0] ?? "U"}
                        </div>

                        <div className="min-w-0">
                            <p className="mb-2 break-words text-xl font-bold sm:text-2xl">
                                {user.name}
                            </p>

                            <p className="mb-2 break-all text-sm text-gray-300">
                                {user.email}
                            </p>

                            <p className="mb-2 inline-flex items-center rounded-2xl border border-white/20 px-2.5 py-1 text-sm text-gray-300">
                                • {user.role} Account
                            </p>
                        </div>
                    </div>

                    <Link to=""
                        className="inline-block rounded-full bg-[#1ED760] px-5 py-3 font-semibold text-black hover:bg-[#1DB954] ">
                        Edit Profile →
                    </Link>
                </section>

                <h1 className="mb-3 text-xl font-semibold">Account details</h1>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                        <p className="text-[13px] font-normal text-gray-300">Full name</p>
                        <p className="text-[16px]">{user.name}</p>
                    </div>
                    <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                        <p className="text-[13px] font-normal text-gray-300">Email address</p>
                        <p className="break-all text-[16px]">{user.email}</p>
                    </div>
                    <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                        <p className="text-[13px] font-normal text-gray-300">Account type</p>
                        <p className="text-[16px]">{user.role}</p>
                    </div>
                    <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                        <p className="text-[13px] font-normal text-gray-300">Password</p>
                        <p className="text-xl">..........</p>
                    </div>
                </div>

                <h1 className="mt-6 text-xl font-semibold">Your library</h1>

                <Link to="/playlist" className="mt-4 flex items-center justify-between gap-4 w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                    <div className="flex min-w-0 items-center gap-4">
                        <div className="w-11 h-11 flex items-center justify-center bg-[#1ED760] rounded-[10px] text-black"><FaMusic /></div>
                        <div>
                            <h1 className="text-lg sm:text-xl">My playlist</h1>
                            <p className="text-[13px] font-normal text-gray-300">Your saved songs in one place</p>
                        </div>
                    </div>
                    <div className="text-[#1ED760] text-2xl">
                        →
                    </div>
                </Link>

                <button onClick={logoutUser}
                    className="mt-4 rounded-2xl border border-red-400/50 px-4 py-2 text-red-300 hover:bg-red-400/10">
                    Log out
                </button>
            </div>
        </Layout>
    )
}

export default profile
