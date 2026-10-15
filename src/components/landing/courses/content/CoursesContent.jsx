import { CoursesList } from "./coursesList/CoursesList"
import { CoursesPagination } from "./pagination/CoursesPagination"
import { CoursesSort } from "./sort/CoursesSort"

const CoursesContent = () => {
    return (
        <div 
            className="w-[96%] h-100 py-5 flex justify-center gap-5 rounded-4xl border-4 border-[#E4E4E4] mx-auto" 
            dir="rtl"
        >
            
            {/* right */}
            <div className="w-[77%] bg-amber-500">

                {/* sort */}
                <CoursesSort />

                {/* courses list */}
                <CoursesList />

                {/* pagination */}
                <CoursesPagination />
            </div>

            {/* left */}
            <div className="w-[20%] bg-amber-400">

            </div>
        </div>
    )
}

export {CoursesContent}