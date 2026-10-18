import { CoursesList } from "./coursesList/CoursesList"
import { CoursesFilter } from "./filter/CoursesFilter"
import { CoursesPagination } from "./pagination/CoursesPagination"
import { CoursesSort } from "./sort/CoursesSort"

const CoursesContent = () => {
    return (
        <div 
            className="w-[96%] h-fit py-5 flex justify-center gap-5 rounded-4xl border-4 border-(--color-Footer) mx-auto" 
            dir="rtl"
        >
            
            {/* right */}
            <div id="coursesWrapper" className="w-[77%]">

                {/* sort */}
                <CoursesSort />

                {/* courses list */}
                <CoursesList />

                {/* pagination */}
                <CoursesPagination />
            </div>

            {/* left */}
            <CoursesFilter />
        </div>
    )
}

export {CoursesContent}