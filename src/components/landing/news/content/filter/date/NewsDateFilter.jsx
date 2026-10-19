import dateIcon from "../../../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { setFromDate, setToDate } from "../../../../../../hooks/redux/CourseFilterSlice"

const NewsDateFilter = () => {

    // date
    const [startDate, setStartDate] = useState("")
    const dispatch = useDispatch()

        const handleStartDateChange = (e) => {
            const value = e.target.value
            setStartDate(value)
            dispatch(setFromDate(value))
}

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={dateIcon} className="md:w-[11%] w-[5%]" />
                تاریخ انتشار
            </label>
            <div className="flex md:flex-col flex-row items-center gap-2 max-w-full h-fit mt-1 ">
                <div className="flex gap-5 items-center">
                    <input 
                        onChange={handleStartDateChange}
                        placeholder="1403/5/20 - 1403/6/20"
                        value={startDate}
                        className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) md:w-65 w-full md:h-12 h-8 rounded-2xl indent mt-2 md:text-[15px] text-[12px] text-left"
                    />
                </div>
            </div>
        </div>
    )
}

export {NewsDateFilter}