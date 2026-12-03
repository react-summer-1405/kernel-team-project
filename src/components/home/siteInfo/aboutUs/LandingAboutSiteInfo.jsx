import Skeleton from "react-loading-skeleton"
import { Link } from "react-router-dom"
import arrowIcon from "../../../../assets/icons/home/arrow-up-left-01-stroke-rounded 1.svg"
import { useTranslation } from "react-i18next"

const LandingAboutSiteInfo = ({landingReport , isPending}) => {

    const { t } = useTranslation()

    return (
        <div className="w-78 h-82 border-2 border-[#E4E4E4] rounded-4xl relative flex flex-col justify-between">

            <h1 className="text-2xl w-[46%] mt-3 ms-5">
                {t("homeSiteInfo.about.title")}
            </h1>

            <div className="flex flex-col justify-between gap-10 text-3xl ms-5 mb-5">
                <div className="h-fit leading-5">
                    {isPending && <Skeleton width={90} height={32} />}
                    <h1>{landingReport?.studentCount}</h1>
                    <span className="text-sm text-[#272727] dark:text-[#eee]"> {t("homeSiteInfo.about.studentsOnline")} </span>
                </div>

                <div className="h-fit leading-5">
                    <h1>13+</h1>
                    <span className="text-sm text-[#272727] dark:text-[#eee]"> {t("homeSiteInfo.about.yearsExperience")} </span>
                </div>
            </div>

            <Link 
                to={"/aboutUs"} 
                className="
                    w-10 h-10 rounded-full bg-[#3772FF] 
                    flex justify-center items-center 
                    absolute end-[4%] top-[4%]
                    hover:bg-[#ccc] transition-colors
                "
            >
                <img src={arrowIcon} className="w-[55%] ltr:-scale-x-100"/>
            </Link>
        </div>
    )
}

export {LandingAboutSiteInfo}