import { Calendar } from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import arrowIcon from "../../../../assets/icons/panel/dashboard/arrow-left-01-stroke-rounded 1.svg"
import { buildStyles, CircularProgressbar } from "react-circular-progressbar"
import { Link } from "react-router-dom"
import editIcon from "../../../../assets/icons/panel/dashboard/pencil-edit-01-stroke-rounded 2.svg"
import { useEffect, useState } from "react"
const PanelDashboardMiddlePart = ({profileCompletionPercentage}) => {

const progress = profileCompletionPercentage
const [animatedValue, setAnimatedValue] = useState(0)

useEffect(() => {
    const duration = 2500
    const startTime = performance.now()
    let frameId

    const step = (now) => {
        const t = Math.min((now - startTime) / duration, 1) 
        const eased = 1 - Math.pow(1 - t, 3)
        setAnimatedValue(Math.round(eased * progress))
        if (t < 1) frameId = requestAnimationFrame(step)
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
    }, [progress])

    return (
        <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6">
            
            {/* comment */}
            <div className="order-2 lg:order-1 w-full lg:w-150 min-h-40 lg:h-76 pb-3 lg:pb-0 bg-white dark:bg-gray-900 shadow rounded-2xl overflow-hidden">

                {/* top */}
                <div className="text-lg flex items-center justify-between w-19/20 mx-auto mt-2">
                    نظرات‌ شما
                    <div className="text-[15px] text-(--color-primary) cursor-pointer flex items-center">
                        مشاهده همه 
                        <img src={arrowIcon} className="h-5" />
                    </div>
                </div>

                {/* content */}
                <div className="flex justify-between items-center gap-1 w-19/20 mx-auto">
                    {/* right */}
                    <div className="w-1/2 h-fit">
                        <p className="text-(--color-body)"> دوره ها </p>
                    </div>

                    <span className="h-[85%] w-1 bg-(--color-Footer)"></span>

                    {/* left */}
                    <div className="w-1/2 h-fit">
                        <p className="text-(--color-body)"> اخبار و مقالات </p>
                    </div>
                </div>
            </div>

            {/* date */}
            <div className="order-1 lg:order-2 w-full lg:w-75 h-76 shadow rounded-2xl overflow-hidden">
                <Calendar 
                    className="my-calender"
                    calendar={persian}
                    locale={persian_fa}
                    value={new Date()}
                    readOnly
                    digits={["0","1","2","3","4","5","6","7","8","9",]}
                    highlightToday
                />
            </div>

            {/* process */}
            <div className="order-3 w-75 h-76 py-5 bg-white dark:bg-gray-900 shadow rounded-2xl hidden lg:flex flex-col items-center justify-between">
                <div className="w-[90%] mx-auto flex items-center justify-between"> 
                    وضعیت اطلاعات حساب
                    <Link to={"/panel/profile/editProfile"}>
                        <img src={editIcon} className="h-6" />
                    </Link>
                </div>

                {/* Percent */}
                <CircularProgressbar
                    styles={buildStyles({
                        pathTransition: "none",
                        pathColor: progress == 100 ? "#3772FF" : progress > 79 ? "#DE59FF" : "#FFC619",
                        trailColor: "#F0F0F0",
                        textColor: progress == 100 ? "#3772FF" : progress > 79 ? "#DE59FF" : "#FFC619",
                    })}
                    className="w-35 h-35 text-2xl"
                    value={animatedValue}
                    text={`${animatedValue}%`}
                />

                {/* Note */}
                <div 
                    className={`
                        w-[90%] mx-auto h-fit 
                        ${progress == 100 ? "text-(--color-primary)" : 
                        progress > 79 ? "text-(--color-PartCard2)" : 
                        "text-(--color-accountStatus)"} 
                        text-[14px] text-center
                    `}
                >
                    {progress == 100 ? "پروفایل شما کامل است:)" : progress > 79 ? ` شما بیشتر از ${"%" + progress} پروفایل خود را تکمیل کرده اید ` : "برای شرکت در دوره ها باید حداقل ٪ ۸۰ از پروفایل خود را تکمیل کنید."}
                </div>
            </div>
        </div>
    )
}

export {PanelDashboardMiddlePart}