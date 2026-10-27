import viewIcon from "../../../assets/icons/panel/FavCourse-FavNews/view-stroke-rounded 1.svg"
import { myReserveGrid } from "../common/listGrid/listGrid"

const statusStyles = {
    approved: { text: "تایید شده", className: "bg-green-100 text-green-600" },
    rejected: { text: "تایید نشده", className: "bg-pink-100 text-pink-600" },
    pending: { text: "در انتظار ادمین", className: "bg-purple-100 text-purple-600" },
}

const PanelMyReserveRow = ({reserve}) => {

    const {
        title,
        teachers,
        date,
        cost,
        status,
    } = reserve

    const currentStatus = statusStyles[status]

    return (
        <div className={`w-full flex items-center gap-3 py-2 lg:py-0 lg:h-16 ${myReserveGrid}`}>

            <div className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg bg-(--color-background2)"></div>

            {/* texts */}
            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">

                <div className="truncate text-lg lg:text-xl font-semibold">
                    {title}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {teachers}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {date}
                </div>

                <div className="truncate text-lg lg:text-xl font-semibold flex items-end justify-end" dir="ltr">
                    <p className="text-sm lg:text-[15px]"> تومان </p>
                    {cost.toLocaleString()}
                </div>

                <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs ${currentStatus.className}`}>
                        {currentStatus.text}
                    </span>
                </div>
            </div>

            {/* icon */}
            <div className="shrink-0 w-9 h-9 lg:w-10 lg:h-10 rounded-full hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors">
                <img src={viewIcon} className="w-[60%]" />
            </div>
        </div>
    )
}

export {PanelMyReserveRow}