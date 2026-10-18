import SliderImport from "multi-range-slider-react";
import priceIcon from "../../../../../../assets/icons/courses/filter/money-04-stroke-rounded 2.svg"
import { useDispatch, useSelector } from "react-redux";
import { setMaxPrice, setMinPrice } from "../../../../../../hooks/redux/CourseFilterSlice";

const CoursePriceFilter = () => {

    const MultiRangeSlider = SliderImport.default ?? SliderImport

    const dispatch = useDispatch()

    const courseFilterPrice = useSelector((state) => state.courseFilter)

    const handlePrice = (e) => {
        dispatch(setMinPrice(e.minValue))
        dispatch(setMaxPrice(e.maxValue))
    }

    return (
        <div className="w-[90%]" dir="ltr">
            <label htmlFor="courseTeachers" className="flex items-center gap-2" dir="rtl">
                <img src={priceIcon} className="w-[11%]" />
                قیمت
                <div className="flex justify-between items-center min-w-2/3">
                    <div className="flex">
                        <p className="text-(--color-body)"> تا </p>
                        {courseFilterPrice?.maxPrice}
                    </div>
                    <div className="flex">
                        <p className="text-(--color-body)"> از </p>
                        {courseFilterPrice?.minPrice}
                    </div>
                </div>
            </label>
            <MultiRangeSlider
                min={0}
                max={10000000}
                step={10000}
                minValue={courseFilterPrice?.minPrice}
                maxValue={courseFilterPrice?.maxPrice}
                onInput={handlePrice}
                ruler={false}
                label={false}
                barInnerColor="#D9D9D9"
                thumbLeftColor="#3772FF"
                thumbRightColor="#3772FF"
                style={{
                    border: "none",
                    boxShadow: "none",
                    padding: "15px 10px"
                }}
            />
        </div>
    )
}

export {CoursePriceFilter}