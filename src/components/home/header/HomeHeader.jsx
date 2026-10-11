import { Link } from "react-router-dom"
import headerIcon from "../../../assets/icons/homeHeader/code-circle-stroke-rounded 1.svg"

const HomeHeader = () => {
    return (
        <div className="w-fit mx-auto my-17 flex flex-col gap-5" dir="rtl">

            <div className="flex items-center gap-3 text-5xl">
                <h1> تجربه‌ای بی‌نظیر در یادگیری </h1>
                <div className="w-13 h-13 shadow-[0_5px_7px_#ccc] rounded-full flex justify-center items-center">
                    <img src={headerIcon} alt="" className="w-[60%]" />
                </div>
                <h1> کدنویسی؛   </h1>
            </div>

            <div className="flex items-center gap-2 text-5xl mx-auto w-fit">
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

            <span className="w-fit m-auto text-[#787878] text-xl">
                آکادمی فوق تخصصی کدنویسی و برنامه‌نویسی از سنین کودکی تا بزرگسالی
            </span>

            <Link 
                className="
                    text-center text-xl text-white 
                    bg-[#3772FF] hover:bg-[#0651ff] 
                    w-fit px-5 py-2.5 mx-auto rounded-4xl
                    transition-colors
                "
            >
                شروع یادگیری
            </Link>
        </div>
    )
}

export {HomeHeader}