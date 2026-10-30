import teachersIcon from "../../../../../../assets/icons/courses/teacher-stroke-rounded 1.svg"

const CourseTeacherFilter = ({handleTeacherValue}) => {

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={teachersIcon} className="md:w-[11%] w-[5%]" />
                اساتید
            </label>
            <select 
                name="teacher" 
                id="courseTeachers" 
                onChange={(e) => handleTeacherValue(e.target.value)}
                className="
                    bg-(--color-squareFooter) 
                    dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 
                    rounded-2xl indent-5
                    mt-2 dark:text-(--bg-NightMode)
                    md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="1"> محمدرضا ساداتی </option>
            </select>
        </div>
    )
}

export {CourseTeacherFilter}