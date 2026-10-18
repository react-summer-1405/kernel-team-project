import catIcon from "../../../../../../assets/icons/courses/filter/cells-stroke-rounded 1.svg"
import { useDispatch } from "react-redux"
import { setCategoryValue } from "../../../../../../hooks/redux/CourseFilterSlice"

const CourseCategoryFilter = () => {

    const dispatch = useDispatch()

    return (
        <div className="w-[90%]">
            <label htmlFor="courseCategory" className="flex items-center gap-2">
                <img src={catIcon} className="w-[11%]" />
                دسته‌بندی
            </label>
            <select 
                name="category" 
                id="courseCategory" 
                onChange={(e) => dispatch(setCategoryValue(e.target.value))}
                className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]"
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="Front-End"> Front-End </option>
                <option value="React Native"> React Native </option>
                <option value="Tailwind Css"> Tailwind Css </option>
                <option value="Next.js"> Next.js </option>
                <option value="Back-End"> Back-End </option>
                <option value="Express.js"> Express.js </option>
                <option value="React.js"> React.js </option>
            </select>
        </div>
    )
}

export {CourseCategoryFilter}