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
            <div className="w-full flex items-center justify-between gap-2 py-3 lg:py-0 lg:h-13 border-b border-(--color-Footer) last:border-b-0 lg:border-b-0">

                <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">
                    <div className="lg:w-40 truncate text-base lg:text-xl font-semibold">
                        {title}
                    </div>

                    <div className="hidden lg:block w-80 truncate text-(--color-body)">
                        {miniDescribe}
                    </div>

                    <div className="w-45 truncate">
                        {teacherName}
                    </div>

                    <div className="w-45 truncate">
                        {handleDate(startTime)}
                    </div>

                    <div className="hidden lg:flex w-50 truncate text-xl font-semibold items-end justify-end" dir="ltr">
                        <p className="text-[15px]"> تومان </p>
                        {cost}
                    </div>
                </div>
                <Link
                    to={`/courses/${courseId}`}
                    className="
                        w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-full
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