import { Link } from "react-router-dom"
import arrowIcon from "../../../../assets/icons/home/arrow-up-left-01-stroke-rounded 1.svg"

const LandingAboutSiteInfo = ({landingReport , isPending}) => {
    return (
        <div className="w-78 h-82 border-4 border-[#E4E4E4] rounded-4xl relative flex flex-col justify-between">

            <h1 className="text-2xl w-[46%] mt-3 mr-5">
                درباره ما بیشتر بخوانید
            </h1>

            <div className="flex flex-col justify-between gap-10 text-3xl mr-5 mb-5">
                <div className="h-fit leading-5">
                    {isPending && <div className="text-[15px] flex items-center">
                        درحال بارگذاری..
                        <div className="w-10 h-10 rounded-full border-b-2 border-dotted animate-spin"></div>
                    </div>}
                    <h1>{landingReport?.studentCount}</h1>
                    <span className="text-sm text-[#272727] dark:text-[#eee]"> دانشجو آنلاین در دوره </span>
                </div>

                <div className="h-fit leading-5">
                    <h1>13+</h1>
                    <span className="text-sm text-[#272727] dark:text-[#eee]"> سال سابقه آموزش تخصصی </span>
                </div>
            </div>

            <Link 
                to={"/aboutUs"} 
                className="
                    w-10 h-10 rounded-full bg-[#3772FF] 
                    flex justify-center items-center 
                    absolute left-[4%] top-[4%]
                    hover:bg-[#ccc] transition-colors
                "
            >
                <img src={arrowIcon} className="w-[55%]"/>
            </Link>
        </div>
    )
}

export {LandingAboutSiteInfo}