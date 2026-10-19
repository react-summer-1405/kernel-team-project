import { useDispatch } from "react-redux"
import { setSortType } from "../../../../../../hooks/redux/CourseSortSlice"
import sortIcon from "../../../../../../assets/icons/courses/filter/sorting-03-stroke-rounded 2.svg"

const CourseSortFilter = () => {
    const dispatch = useDispatch()

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm md:hidden block">
            <label htmlFor="courseSort" className="flex items-center gap-2">
                <img src={sortIcon} className="md:w-[11%] w-[5%]" />
                ترتیب
            </label>
            <select 
                name="sort" 
                id="courseSort" 
                onChange={(e) => dispatch(setSortType(e.target.value))}
                className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="likeCount"> محبوب ‌ترین </option>
                <option value="courseRate"> پرامتیاز ترین </option>
                <option value="currentRegistrants"> پرطرفدار ترین </option>
            </select>
        </div>
    )
}

export {CourseSortFilter}