import { Link } from "react-router-dom"
import viewIcon from "../../../../assets/icons/panel/dashboard/view-stroke-rounded 1.svg"

const PanelCoursesPackage = ({course}) => {

    const {
        courseId,
        title ,
        teacherName,
        startTime,
        cost,
        miniDescribe,
    } = course

    const handleDate = (date) => {
        return new Intl.DateTimeFormat("fa-IR" , {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    return (
        <div className="w-full h-13 flex items-center justify-between gap-2">
            <div className="w-40 truncate text-xl font-semibold">
                {title}
            </div>

            <div className="w-80 truncate text-(--color-body)">
                {miniDescribe}
            </div>

            <div className="w-45 truncate">
                {teacherName}
            </div>

            <div className="w-45 truncate">
                {handleDate(startTime)}
            </div>

            <div className="w-50 truncate text-xl font-semibold flex items-end justify-end" dir="ltr">
                <p className="text-[15px]"> تومان </p>
                {cost}
            </div>

            <Link 
                to={`/courses/${courseId}`}
                className="
                    w-12 h-12 rounded-full 
                    bg-white hover:bg-(--color-background3) 
                    dark:bg-gray-900 dark:hover:bg-gray-800
                    flex items-center justify-center 
                    cursor-pointer transition-colors
                "
            >
                <img src={viewIcon} className="w-[60%]" />
            </Link>
        </div>
    )
}

export {PanelCoursesPackage}