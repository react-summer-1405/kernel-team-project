import deleteIcon from "../../../assets/icons/panel/FavCourse-FavNews/cancel-01-stroke-rounded 1.svg"
import reserveIcon from "../../../assets/icons/panel/FavCourse-FavNews/book-download-stroke-rounded 1.svg"
import { favNewsGrid } from "../common/listGrid/listGrid"

const iconBtn = "w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-full hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const PanelFavNewsRow = ({news}) => {

    const {
        title,
        about,
        publisher,
        date,
    } = news

    return (
        <div className={`w-full flex items-center gap-3 py-2 lg:py-0 lg:h-16 ${favNewsGrid}`}>

            <div className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg bg-(--color-background2)"></div>

            {/* texts */}
            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">

                <div className="truncate text-lg lg:text-xl font-semibold">
                    {title}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {about}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {publisher}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {date}
                </div>
            </div>

            {/* icons */}
            <div className="shrink-0 flex items-center">
                <div className={iconBtn}>
                    <img src={reserveIcon} className="w-[60%]" />
                </div>

                <div className={iconBtn}>
                    <img src={deleteIcon} className="w-[60%]" />
                </div>
            </div>
        </div>
    )
}

export {PanelFavNewsRow}