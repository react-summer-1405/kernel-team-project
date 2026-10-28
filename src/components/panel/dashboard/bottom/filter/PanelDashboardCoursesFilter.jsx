import { useState } from "react"
import { CourseDateFilter } from "../../../../landing/courses/content/filter/date/CourseDateFilter"
import { CoursePriceFilter } from "../../../../landing/courses/content/filter/price/CoursePriceFilter"
import { CourseSearchFilter } from "../../../../landing/courses/content/filter/search/CourseSearchFilter"
import { CourseTeacherFilter } from "../../../../landing/courses/content/filter/teacher/CourseTeacherFilter"

const PanelDashboardCoursesFilter = () => {

    // فقط برای موبایل: باز و بسته شدن فیلترها
    const [isOpen, setIsOpen] = useState(false)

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
        <div className="w-full">

            {/* filter button (mobile) */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden px-6 py-1.5 mb-3 rounded-4xl bg-(--color-primary) text-white cursor-pointer" 
            >
                فیلتر
            </button>

            <div 
                className={`
                    ${isOpen ? "flex" : "hidden"} lg:flex 
                    flex-col lg:flex-row lg:items-center lg:justify-between 
                    gap-4 lg:gap-2 w-full
                `}
            >
                <div className="w-full lg:w-80">
                    <CourseSearchFilter handleSearchValue={handleSearchValue}/>
                </div>

                <div className="w-full lg:w-80">
                    <CourseDateFilter handleStartDateValue={handleStartDateValue} handleEndDateValue={handleEndDateValue} />
                </div>

                <div className="w-full lg:w-80">
                    <CourseTeacherFilter handleTeacherValue={handleTeacherValue}/>
                </div>

                <div className="w-full lg:w-80">
                    <CoursePriceFilter handleMinPriceValue={handleMinPriceValue} handleMaxPriceValue={handleMaxPriceValue}/>
                </div>
            </div>
        </div>
    )
}

export {PanelDashboardCoursesFilter}