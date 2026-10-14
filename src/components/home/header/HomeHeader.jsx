import { Link } from "react-router-dom"
import headerIcon from "../../../assets/icons/homeHeader/code-circle-stroke-rounded 1.svg"

const HomeHeader = () => {
    return (
        <div className="w-fit mx-auto my-17 flex flex-col gap-5" dir="rtl">

            <div className="flex items-center gap-3 lg:text-5xl sm:text-2xl text-md mx-auto transition-all">
                <h1> تجربه‌ای بی‌نظیر در یادگیری </h1>

                <div 
                    className="
                        lg:w-13 lg:h-13 w-8 h-8
                        dark:bg-gray-600 
                        shadow-[0_5px_7px_#ccc] rounded-full 
                        flex justify-center items-center
                    "
                >
                    <img src={headerIcon} alt="" className="w-[60%]" />
                </div>
                <h1> کدنویسی؛   </h1>
            </div>

            <div className="flex items-center gap-2 lg:text-5xl sm:text-2xl text-md mx-auto w-fit transition-all">
                از
                <h1 className="text-[#3772FF]">
                    مبتدی 
                </h1>
                تا
                <h1 className="text-[#FF4242]">
                    حرفه ای
                </h1>
                !
            </div>

            <span className="w-fit m-auto text-[#787878] lg:text-xl sm:text-sm text-[8px] transition-all">
                آکادمی فوق تخصصی کدنویسی و برنامه‌نویسی از سنین کودکی تا بزرگسالی
            </span>

            <Link 
                to={"/courses"}
                className="
                    text-center md:text-xl text-sm text-white 
                    bg-[#3772FF] hover:bg-[#0651ff] 
                    w-fit md:px-5 md:py-2.5 px-2.5 py-1.75
                    mx-auto rounded-4xl
                    transition-all
                "
            >
                شروع یادگیری
            </Link>
        </div>
    )
}

export {HomeHeader}