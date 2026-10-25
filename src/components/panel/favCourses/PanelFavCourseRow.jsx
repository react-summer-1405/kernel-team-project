import deleteIcon from "../../../assets/icons/panel/delete-02-stroke-rounded 1.svg"
import reserveIcon from "../../../assets/icons/panel/time-setting-03-stroke-rounded 1.svg"
import viewIcon from "../../../assets/icons/panel/dashboard/view-stroke-rounded 1.svg"

const PanelFavCourseRow = ({course}) => {

    const {
        title ,
        teachers,
        date,
        cost,
    } = course

    return (
        <div className="w-full h-13 flex items-center justify-between gap-2">

            <div className="w-12 h-12 rounded-2xl bg-(--color-background2)"></div>

            <div className="w-40 truncate text-xl font-semibold">
                {title}
            </div>

            <div className="w-45 truncate">
                {teachers}
            </div>

            <div className="w-45 truncate">
                {date}
            </div>

            <div className="w-50 truncate text-xl font-semibold flex items-end justify-end" dir="ltr">
                <p className="text-[15px]"> تومان </p>
                {cost}
            </div>

            <div className="flex items-center">
                <div 
                    className="
                        w-12 h-12 rounded-full 
                        bg-white hover:bg-(--color-background3) 
                        flex items-center justify-center 
                        cursor-pointer transition-colors
                    "
                >
                    <img src={deleteIcon} className="w-[60%]" />
                </div>

                <div 
                    className="
                        w-12 h-12 rounded-full 
                        bg-white hover:bg-(--color-background3) 
                        flex items-center justify-center 
                        cursor-pointer transition-colors
                    "
                >
                    <img src={reserveIcon} className="w-[60%]" />
                </div>

                <div 
                    className="
                        w-12 h-12 rounded-full 
                        bg-white hover:bg-(--color-background3) 
                        flex items-center justify-center 
                        cursor-pointer transition-colors
                    "
                >
                    <img src={viewIcon} className="w-[60%]" />
                </div>
            </div>
        </div>
    )
}

export {PanelFavCourseRow}