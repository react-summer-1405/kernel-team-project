import lightHumberLogo from "../../../../../assets/icons/landingLayout/menu-alt-03-svgrepo-comLight.svg"
import darkHumberLogo from "../../../../../assets/icons/landingLayout/menu-alt-03-svgrepo-comDark.svg"
import homeRouteLogo from "../../../../../assets/icons/landingLayout/home-01-stroke-rounded 1.svg"
import courseRouteLogo from "../../../../../assets/icons/landingLayout/book-02-stroke-rounded 1.svg"
import newsRouteLogo from "../../../../../assets/icons/landingLayout/news-01-stroke-rounded 1.svg"
import academyNameLogo from "../../../../../assets/icons/landingLayout/Untitled-1 3.svg"
import contactUsRouteLogo from "../../../../../assets/icons/landingLayout/flip-phone-stroke-rounded 1.svg"
import instagramIcon from "../../../../../assets/icons/landingLayout/instagram-stroke-rounded 1.svg"
import telegramIcon from "../../../../../assets/icons/landingLayout/telegram-stroke-rounded 1.svg"
import { useState } from "react"
import { HeaderHumberNavigate } from "./humberNavigate/HeaderHumberNavigate"
import { Link } from "react-router-dom"
import { AuthAndDark } from "../authAndDark/AuthAndDark"

const HeaderHumber = ({isDark , setIsDark , academyLogo}) => {

    const [humberMenu, setHumberMenu] = useState(false)

    return (
        <div
            className={`
                flex flex-col items-center h-fit
                lg:hidden transition-all duration-200
                z-30 left-0 bg-white dark:bg-gray-900
                md:shadow-[0_4px_5px_#aaa] 
                shadow-[0_-4px_5px_#ccc] dark:shadow-none 
                max-md:rounded-t-4xl
                ${humberMenu ? "w-full md:w-1/2 bottom-0 md:absolute fixed" : "w-0 top-0 absolute"}
            `}
        >
            <div
                onClick={() => setHumberMenu(!humberMenu)}
                className={`
                    flex justify-center items-center 
                    w-20 h-fit cursor-pointer 
                    absolute top-0 left-0 
                    ${humberMenu && 
                        "mt-2.5 ml-2 py-0.5 border border-(--color-danger) text-(--color-danger) hover:bg-(--color-danger) hover:text-white rounded-4xl transition-colors"
                    }
                `}
            >
                {humberMenu ? 
                    <p className="w-fit h-fit"> بستن </p> : 
                    <img 
                        src={isDark ? darkHumberLogo : lightHumberLogo}
                        className="w-[60%]"
                    />
                }
                
            </div>

            {/* humber header */}
            <AuthAndDark 
                isDark={isDark} 
                setIsDark={setIsDark} 
                parentStyle={` lg:hidden items-center w-full ml-18 gap-5 scale-75 ${humberMenu ? "flex" : "hidden"}`}
            />

            {/* navigates */}
            <div className={`w-[90%] h-fit ${humberMenu ? "flex" : "hidden"} flex-col gap-2 mt-12 pb-3 border-b border-[#E4E4E4]`}>

                {/* home */}
                <HeaderHumberNavigate 
                    icon={homeRouteLogo} 
                    navTo={"/"} 
                    title={"خانه"} 
                    note={"صفحه اصلی"}
                />
                
                {/* courses */}
                <HeaderHumberNavigate 
                    icon={courseRouteLogo} 
                    navTo={"/courses"} 
                    title={"دوره ها"} 
                    note={"تمامی دوره های برگزار شده یا درحال برگزاری"}
                />

                {/* news */}
                <HeaderHumberNavigate 
                    icon={newsRouteLogo} 
                    navTo={"/news"} 
                    title={"اخبار و مقالات"} 
                    note={"خبر های پژوهشگاه و مقالاتی مرتبط با برنامه نویسی و ..."}
                />

                {/* contact us */}
                <HeaderHumberNavigate 
                    icon={contactUsRouteLogo} 
                    navTo={"/contactUs"} 
                    title={"ارتباط باما"} 
                    note={""}
                />
            </div>

            {/* humber footer */}
            <div className={`${humberMenu ? "flex" : "hidden"} w-[90%] justify-between items-center my-2`}>

                {/*logo  */}
                <div className="flex justify-center items-center gap-2 w-fit">
                    <img src={academyLogo} className="w-8" />
                    <img src={academyNameLogo} className="h-8 mt-3" />
                </div>

                {/* socials */}
                <div className="flex gap-3 w-fit">

                    <Link to={""}>
                        <img src={telegramIcon} className="" />
                    </Link>

                    <Link to={""}>
                        <img src={instagramIcon} className="" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export {HeaderHumber}