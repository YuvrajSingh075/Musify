
const ChangePass = () => {
    return (
        <div className="">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                    <label htmlFor="">Full Name : </label>
                    <input type="text" />
                </div>
                <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                    <label htmlFor=""> Email Adress: </label>
                    <input type="text" />
                </div>
                <div className="w-full px-4 py-3 bg-[#151B18] rounded-xl border border-white/10">
                    <label htmlFor="">Role : </label>
                    <input type="text" />
                </div>
               
            </div>
        </div>
    )
}

export default ChangePass
