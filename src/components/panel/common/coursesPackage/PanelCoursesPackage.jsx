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
        <div className="w-full flex items-center justify-between gap-2 py-3 lg:py-0 lg:h-13 border-b border-(--color-Footer) last:border-b-0 lg:border-b-0">

            {/* texts (mobile: stacked / desktop: separate columns) */}
            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">
                <div className="lg:w-40 truncate text-base lg:text-xl font-semibold">
                    {title}
                </div>

                <div className="hidden lg:block w-80 truncate text-(--color-body)">
                    {desc}
                </div>

                <div className="lg:w-45 truncate text-sm lg:text-base text-(--color-body) lg:text-inherit">
                    {teachers}
                </div>

                <div className="lg:w-45 truncate text-sm lg:text-base text-(--color-body) lg:text-inherit">
                    {date}
                </div>
            </div>

            {/* price (desktop only) */}
            <div className="hidden lg:flex w-50 truncate text-xl font-semibold items-end justify-end" dir="ltr">
                <p className="text-[15px]"> تومان </p>
                {cost}
            </div>

            <div 
                className="
                    w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-full 
                    bg-white hover:bg-(--color-background3) 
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