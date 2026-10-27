import { useDispatch } from "react-redux"
import { CourseDateFilter } from "../../../../landing/courses/content/filter/date/CourseDateFilter"
import { CoursePriceFilter } from "../../../../landing/courses/content/filter/price/CoursePriceFilter"
import { CourseSearchFilter } from "../../../../landing/courses/content/filter/search/CourseSearchFilter"
import { CourseTeacherFilter } from "../../../../landing/courses/content/filter/teacher/CourseTeacherFilter"
import { setFromDate, setMaxPrice, setMinPrice, setSearchValue, setTeacherValue, setToDate } from "../../../../../hooks/redux/PanelDashboardSlice"

const PanelDashboardCoursesFilter = () => {

    const dispatch = useDispatch()

    // search
    const handleSearchValue = (value) => {
        dispatch(setSearchValue(value))
    }

    // teacher
    const handleTeacherValue = (value) => {
        dispatch(setTeacherValue(value))
    }

    // price
    const handleMinPriceValue = (value) => {
        dispatch(setMinPrice(value))
    }
    const handleMaxPriceValue = (value) => {
        dispatch(setMaxPrice(value))
    }

    // date
    const handleStartDateValue = (value) => {
        dispatch(setFromDate(value))
    }
    const handleEndDateValue = (value) => {
        dispatch(setToDate(value))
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