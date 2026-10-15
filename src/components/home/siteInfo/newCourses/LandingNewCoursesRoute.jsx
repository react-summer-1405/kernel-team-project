import { Link } from "react-router-dom"
import panelPic from "../../../../assets/pictures/home/Group 143.svg"
import arrowIcon from "../../../../assets/icons/home/arrow-up-left-01-stroke-rounded 2.svg"

const LandingNewCoursesRoute = () => {
    return (
        <div className="w-100 h-82 bg-[#3772FF] rounded-4xl text-white relative">

            <div className="w-[90%] mx-auto mt-5">
                <h1 className="text-xl font-bold">
                    دوره‌های جدید تابستانه!
                </h1>

                <div className="w-[40%] h-fit text-wrap mt-5 text-sm">
                    شروع دوره های جدید مبتدی و پیشرفته برای همین تابستان
                </div>
            </div>

            <Link 
                to={"/courses"} 
                className="
                    w-10 h-10 rounded-full bg-white 
                    flex justify-center items-center 
                    absolute left-[4%] top-[4%]
                    hover:bg-[#eee] transition-colors
                "
            >
                <img src={arrowIcon} className="w-[55%]"/>
            </Link>

            <img src={panelPic} className="absolute w-[65%] left-0 bottom-0"/>
        </div>
    )
}

export {LandingNewCoursesRoute}