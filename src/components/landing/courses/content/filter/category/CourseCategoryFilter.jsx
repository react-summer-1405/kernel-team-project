import catIcon from "../../../../../../assets/icons/courses/filter/cells-stroke-rounded 1.svg"
import { useDispatch } from "react-redux"
import { setCategoryValue } from "../../../../../../hooks/redux/CourseFilterSlice"

const CourseCategoryFilter = () => {

    const dispatch = useDispatch()

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseCategory" className="flex items-center gap-2">
                <img src={catIcon} className="md:w-[11%] w-[5%]" />
                دسته‌بندی
            </label>
            <select 
                name="category" 
                id="courseCategory" 
                onChange={(e) => dispatch(setCategoryValue(e.target.value))}
                className="
                    bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 
                    rounded-2xl indent-5 mt-2 
                    md:text-[15px] text-[12px]
                "
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="f9b7d9d0-912c-4859-9925-94b19326098e"> Front-End </option>
                <option value="5100b94d-9197-4286-9ba3-8f785f8e65f3"> React Native </option>
                <option value="cf6908bd-c509-46b1-981a-05679baeda12"> Tailwind Css </option>
                <option value="5c80a8b0-7f7f-4971-8909-7627d5ac3620"> Next.js </option>
                <option value="7455210a-fa35-4c05-a397-289c2feb2dc7"> Back-End </option>
                <option value="3b658da9-9666-4e1f-9ad9-a40ba506c2cc"> Express.js </option>
                <option value="af127728-cbac-4c92-bf75-3cf2cdaf66d0"> React.js </option>
                <option value="c955cc43-c528-4976-9bcc-3936244d4cdd"> Tanstack Query </option>
                <option value="17616f69-a93b-460f-a2c7-b2e868ce7235"> Vue js </option>
                <option value="054759bb-c1ba-49be-82b1-dd2f78254cba"> Vercel </option>
                <option value="dd618249-b5ba-48c3-b00f-88acdf2b1e3d"> انگولار </option>
                <option value="73aa7729-75b6-4847-93b8-bfce500e00d4"> next </option>
            </select>
        </div>
    )
}

export {CourseCategoryFilter}