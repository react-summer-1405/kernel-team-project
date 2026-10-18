import dateIcon from "../../../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import { useState } from "react"
import { Mask } from "react-persian-range-picker"
import { useDispatch } from "react-redux"
import { setFromDate, setToDate } from "../../../../../../hooks/redux/CourseFilterSlice"

const CourseDateFilter = () => {

    // date
    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)

    const dispatch = useDispatch()

        dispatch(setFromDate(startDate))
        dispatch(setToDate(endDate))

    return (
        <div className="w-[90%]">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={dateIcon} className="w-[11%]" />
                تاریخ برگزاری
            </label>
            <div className="flex flex-col items-center gap-2 max-w-full h-fit">
                <div className="flex gap-5 items-center">
                    از
                    <Mask 
                        calendarType="jalali"
                        maskPlaceHolder="روز/ماه/سال"
                        value={startDate}
                        onMaskChange={setStartDate}
                    />
                </div>

                <div className="flex gap-5 items-center">
                    تا
                    <Mask 
                        calendarType="jalali"
                        maskPlaceHolder="روز/ماه/سال"
                        value={endDate}
                        onMaskChange={setEndDate}
                    />
                </div>
            </div>
        </div>
    )
}

export {CourseDateFilter}