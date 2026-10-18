import teachersIcon from "../../../../../../assets/icons/courses/teacher-stroke-rounded 1.svg"
import { useDispatch } from "react-redux"
import { setTeacherValue } from "../../../../../../hooks/redux/CourseFilterSlice"

const CourseTeacherFilter = () => {

    const dispatch = useDispatch()

    return (
        <div className="w-[90%]">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={teachersIcon} className="w-[11%]" />
                اساتید
            </label>
            <select 
                name="teacher" 
                id="courseTeachers" 
                onChange={(e) => dispatch(setTeacherValue(e.target.value))}
                className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]"
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="1"> محمدرضا ساداتی </option>
            </select>
        </div>
    )
}

export {CourseTeacherFilter}