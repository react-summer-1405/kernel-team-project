import authLayoutLogo from "../../assets/icons/authLayout/authLogo.svg"
import { Outlet } from "react-router-dom"

const AuthLayout = () => {
    return (
        <div className="w-full h-full fixed bg-white flex justify-center items-center">

            {/* left */}
            <div className="w-[58%] h-full flex justify-center items-center" dir="rtl">
                <Outlet />
            </div>

            {/* right */}
            <div className="w-[42%] h-full bg-[#E4E4E4]" dir="rtl">
                {/* logo */}
                <div className="w-[40%] mr-[7%] mt-[12%] text-[#3772FF] text-lg font-bold flex justify-center items-center gap-[8%]">
                    <img className="w-[20%]" src={authLayoutLogo}/>
                    <div> آکادمی کدنویسی بحر </div>
                </div>
            </div>
        </div>
    )
}

export {AuthLayout}