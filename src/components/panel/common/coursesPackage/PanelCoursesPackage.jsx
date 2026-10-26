import viewIcon from "../../../../assets/icons/panel/dashboard/view-stroke-rounded 1.svg"

const PanelCoursesPackage = ({course}) => {

    const {
        title ,
        teachers,
        date,
        cost,
        desc,
    } = course

    return (
        <div className="w-full h-13 flex items-center justify-between gap-2">
            <div className="w-40 truncate text-xl font-semibold">
                {title}
            </div>

            <div className="w-80 truncate text-(--color-body)">
                {desc}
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

            <div 
                className="
                    w-12 h-12 rounded-full 
                    bg-white hover:bg-(--color-background3) 
                    dark:bg-gray-900 dark:hover:bg-gray-800
                    flex items-center justify-center 
                    cursor-pointer transition-colors
                "
            >
                <img src={viewIcon} className="w-[60%]" />
            </div>
        </div>
    )
}

export {PanelCoursesPackage}