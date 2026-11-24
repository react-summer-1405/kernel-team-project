import { useEffect, useState } from "react"
import { CoursesList } from "./coursesList/CoursesList"
import { CoursesFilter } from "./filter/CoursesFilter"
import { CoursesPagination } from "./pagination/CoursesPagination"
import { CoursesSort } from "./sort/CoursesSort"
import { useTranslation } from "react-i18next"

const CoursesContent = () => {

    const { i18n } = useTranslation()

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
            dir={i18n.dir()}
        >
            
            {/* right */}
            <div id="coursesWrapper" className="w-[77%]">

                {/* sort */}
                <CoursesSort coursesStyleType={coursesStyleType} setCoursesStyleType={setCoursesStyleType}/>

                {/* courses list */}
                <CoursesList  coursesStyleType={coursesStyleType}/>

                {/* pagination */}
                <CoursesPagination />
            </div>

            {/* left */}
            <CoursesFilter />
        </div>
    )
}

export {CoursesContent}