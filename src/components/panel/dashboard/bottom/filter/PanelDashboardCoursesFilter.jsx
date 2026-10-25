import { CourseDateFilter } from "../../../../landing/courses/content/filter/date/CourseDateFilter"
import { CoursePriceFilter } from "../../../../landing/courses/content/filter/price/CoursePriceFilter"
import { CourseSearchFilter } from "../../../../landing/courses/content/filter/search/CourseSearchFilter"
import { CourseTeacherFilter } from "../../../../landing/courses/content/filter/teacher/CourseTeacherFilter"

const PanelDashboardCoursesFilter = () => {

    const handleSearchValue = (value) => {
        console.log(value)
    }

    const handleStartDateValue = (value) => {
        console.log(value)
    }

    const handleEndDateValue = (value) => {
        console.log(value)
    }

    const handleTeacherValue = (value) => {
        console.log(value)
    }

    const handleMinPriceValue = (value) => {
        console.log(value)
    }

    const handleMaxPriceValue = (value) => {
        console.log(value)
    }

    return (
        <div className="flex items-center justify-between gap-2 w-full">
            <div className="w-80">
                <CourseSearchFilter handleSearchValue={handleSearchValue}/>
            </div>

            <div className="w-80">
                <CourseDateFilter handleStartDateValue={handleStartDateValue} handleEndDateValue={handleEndDateValue} />
            </div>

            <div className="w-80">
                <CourseTeacherFilter handleTeacherValue={handleTeacherValue}/>
            </div>

            <div className="w-80">
                <CoursePriceFilter handleMinPriceValue={handleMinPriceValue} handleMaxPriceValue={handleMaxPriceValue}/>
            </div>
        </div>
    )
}

export {PanelDashboardCoursesFilter}