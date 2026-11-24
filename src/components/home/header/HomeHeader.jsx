import { Link } from "react-router-dom"
import headerIcon from "../../../assets/icons/homeHeader/code-circle-stroke-rounded 1.svg"
import { useTranslation } from "react-i18next"

const HomeHeader = () => {

    const { t, i18n } = useTranslation()

    return (
        <div className="w-fit mx-auto my-17 flex flex-col gap-5" dir={i18n.dir()}>

            <div className="flex flex-wrap items-center justify-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <h1 className="text-nowrap">{t("homeHeader.title")}</h1>

                <div 
                    className="
                        md:w-13 md:h-13 w-8 h-8
                        dark:bg-gray-600 
                        shadow-[0_5px_7px_#ccc] rounded-full 
                        flex justify-center items-center
                    "
                >
                    <img src={headerIcon} alt="" className="w-[60%]" />
                </div>
                <h1>{t("homeHeader.topic")}</h1>
            </div>

            <div className="flex items-center gap-2 md:text-5xl text-3xl mx-auto w-fit transition-all">
                {t("homeHeader.levels.from")}
                <h1 className="text-[#3772FF]">
                    {t("homeHeader.levels.beginner")}
                </h1>
                {t("homeHeader.levels.to")}
                <h1 className="text-[#FF4242]">
                    {t("homeHeader.levels.professional")}
                </h1>
                !
            </div>

            <span className="w-fit m-auto text-[#787878] md:text-xl text-sm transition-all text-center">
                {t("homeHeader.subtitle")}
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
                {t("homeHeader.startButton")}
            </Link>
        </div>
    )
}

export {HomeHeader}