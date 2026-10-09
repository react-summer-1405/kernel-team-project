import authLayoutLogo from "../../assets/icons/authLayout/authLogo.svg"
import { Outlet } from "react-router-dom"
import { AuthStepsHandler } from "./authSteps/AuthStepsHandler"

const AuthLayout = () => {
    return (
        <div className="w-full h-fit py-[5%] bg-white flex justify-end items-center" dir="rtl">

            {/* left */}
            <div className="w-[42%] h-full fixed right-0 top-0 bg-[#E4E4E4]">
                {/* logo */}
                <div className="w-[80%] mx-auto mt-[12%] text-[#3772FF] text-lg font-bold flex justify-start items-center gap-[8%]">
                    <img className="w-15" src={authLayoutLogo}/>
                    <div> آکادمی کدنویسی بحر </div>
                </div>

                <AuthStepsHandler />
            </div>

            {/* right */}
            <div className="w-[58%] h-full flex justify-center items-center">
                <Outlet />
            </div>
        </div>
    )
}

export {AuthLayout}