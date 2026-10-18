import { CourseSearchFilter } from "./search/CourseSearchFilter"
import { CourseCategoryFilter } from "./category/CourseCategoryFilter"
import { CourseLevelFilter } from "./level/CourseLevelFilter";
import { CourseTeacherFilter } from "./teacher/CourseTeacherFilter";
import { CoursePriceFilter } from "./price/CoursePriceFilter"
import { CourseDateFilter } from "./date/CourseDateFilter"

const CoursesFilter = () => {
    return (
        <div className="w-73 h-max py-5 flex flex-col items-center gap-5 bg-(--color-Footer) rounded-4xl">

            {/* search */}
            <CourseSearchFilter />

            {/* category */}
            <CourseCategoryFilter />

            {/* level */}
            <CourseLevelFilter />

            {/* teachers */}
            <CourseTeacherFilter />

            {/* price */}
            <CoursePriceFilter />

            {/* date */}
            <CourseDateFilter />
        </div>
    )
}

export {CoursesFilter}