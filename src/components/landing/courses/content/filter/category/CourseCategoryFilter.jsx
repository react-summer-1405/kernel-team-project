import { useQuery } from "@tanstack/react-query"
import catIcon from "../../../../../../assets/icons/courses/filter/cells-stroke-rounded 1.svg"
import { getCoursesListTech } from "../../../../../../services/api/get-data/CoursesList"
import { CoursesFilterOption } from "../common/CoursesFilterOption"

const CourseCategoryFilter = ({handleCategoryValue}) => {

    const coursesTechList = useQuery({
        queryFn: getCoursesListTech,
        queryKey: ["coursesTech"],
    })

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseCategory" className="flex items-center gap-2">
                <img src={catIcon} className="md:w-[11%] w-[5%]" />
                دسته‌بندی
            </label>

            {coursesTechList.isPending ? 
            <div className="w-6 h-6 rounded-full border-b-2 animate-spin"></div> :
            coursesTechList.isError ?
            <div className="text-(--color-danger)">مشکلی در دریافت لیست دسته بندی ها بوجود آمده است {coursesTechList.error?.message}</div> :

            <select 
                name="category" 
                id="courseCategory" 
                onChange={(e) => handleCategoryValue(e.target.value)}
                className="
                    bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 
                    rounded-2xl indent-5 mt-2 
                    md:text-[15px] text-[12px]
                "
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                {coursesTechList?.data?.map((item) => (
                    <CoursesFilterOption value={item?.id} title={item?.techName}/>
                ))}
            </select>}
        </div>
    )
}

export {CourseCategoryFilter}