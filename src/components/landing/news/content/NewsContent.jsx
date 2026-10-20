import { useEffect, useState } from "react"
import { NewsList } from "./newsList/NewsList"
import { NewsSort } from "./sort/NewsSort"
import { NewsPagination } from "./pagination/NewsPagination"
import { NewsFilter } from "./filter/NewsFilter"

const NewsContent = () => {

    const [coursesStyleType, setCoursesStyleType] = useState(false)

    useEffect(() => {
        const media = window.matchMedia("(max-width: 1180px)")

        const handleResponsive = (event) => {
            if (event.matches) {
                setCoursesStyleType(false)
            }
        }

        handleResponsive(media)

        media.addEventListener("change" , handleResponsive)

        return () => {
            media.removeEventListener("change" , handleResponsive)
        }
    }, [coursesStyleType])
    

    return (
        <div 
            className="w-[96%] h-fit py-5 flex justify-center gap-5 rounded-4xl border-4 border-(--color-Footer) mx-auto relative" 
            dir="rtl"
        >
            
            {/* right */}
            <div id="coursesWrapper" className="w-[77%]">

                {/* sort */}
                <NewsSort coursesStyleType={coursesStyleType} setCoursesStyleType={setCoursesStyleType}/>

                {/* courses list */}
                <NewsList  coursesStyleType={coursesStyleType}/>

                {/* pagination */}
                <NewsPagination />
            </div>

            {/* left */}
            <NewsFilter />
        </div>
    )
}

export {NewsContent}