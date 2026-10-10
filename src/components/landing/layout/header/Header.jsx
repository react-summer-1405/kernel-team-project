import { Link } from "react-router-dom"
import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg"
import darkModeLogo from "../../../../assets/icons/landingLayout/moon-02-stroke-rounded 1.svg"
import { HeaderNavigates } from "./headerNavigates/HeaderNavigates"

const Header = () => {
    return (
        <div className="w-[95%] h-fit mx-auto py-[1%] flex justify-between items-center" dir="rtl">
            {/* logo */}
            <div className="flex items-center gap-5">

                {/* logo */}
                <img src={academyLogo} className="w-10"/>

                {/* note */}
                <div className="text-[#3772FF] text-lg font-bold">
                    آکادمی کدنویسی بحر 
                </div>
            </div>

            {/* navigates */}
            <div className="flex justify-center items-center gap-12">

                {/* home */}
                <HeaderNavigates navigateTo={"/"} note={"خانه"}/>

                {/* courses */}
                <HeaderNavigates navigateTo={"/courses"} note={"دوره ها"}/>

                {/* news */}
                <HeaderNavigates navigateTo={"/news"} note={"اخبار و مقالات"}/>

                {/* contact us */}
                <HeaderNavigates navigateTo={"/contactUs"} note={"ارتباط باما"}/>
            </div>

            {/* auth and dark mode */}
            <div className="flex items-center gap-5">

                {/* dark mode */}
                <div 
                    className="
                        w-12 h-12 rounded-full 
                        shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa] 
                        flex justify-center items-center 
                        cursor-pointer transition-all
                    "
                >
                    <img src={darkModeLogo} alt="" className="w-[50%]"/>
                </div>

                {/* link to auth */}
                <Link to={"/auth"} className="bg-[#3772FF] hover:bg-[#0651ff] transition-colors py-3 px-5 text-[#FEFDFF] rounded-4xl">
                    ورود یا ثبت نام
                </Link>
            </div>
        </div>
    )
}

export {Header}