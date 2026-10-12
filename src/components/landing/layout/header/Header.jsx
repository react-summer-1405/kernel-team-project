import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg"
import { HeaderNavigates } from "./headerNavigates/HeaderNavigates"
import { useEffect, useState } from "react"
import { HeaderHumber } from "./humberMenu/HeaderHumber"
import { AuthAndDark } from "./authAndDark/AuthAndDark"

const Header = () => {

    const [isDark, setIsDark] = useState(() => {
        return localStorage.getItem("theme") === "dark"
    })

    useEffect(() => {
        document.documentElement.classList.toggle("dark" , isDark)

        localStorage.setItem("theme" , isDark ? "dark" : "light")
    }, [isDark])
    

    return (
        <div className="lg:w-[95%] md:w-[97%] w-full h-fit lg:mx-auto py-[1%] flex justify-between items-center relative" dir="rtl">
            {/* logo */}
            <div className="flex items-center gap-5">

                {/* logo */}
                <img src={academyLogo} className="w-10"/>

                {/* note */}
                <div className="text-[#3772FF] text-lg font-bold hidden lg:block">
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
            <AuthAndDark isDark={isDark} setIsDark={setIsDark} parentStyle={"lg:flex hidden items-center gap-5"}/>

            {/* humber menu */}
            <HeaderHumber isDark={isDark} setIsDark={setIsDark} academyLogo={academyLogo}/>
        </div>
    )
}

export {Header}