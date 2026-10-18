import searchIconLight from "../../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import searchIconDark from "../../../../../assets/icons/courses/filter/search-01-stroke-rounded 2.svg"
import catIcon from "../../../../../assets/icons/courses/filter/cells-stroke-rounded 1.svg"
import levelIcon from "../../../../../assets/icons/courses/filter/layers-01-stroke-rounded 2.svg"
import teachersIcon from "../../../../../assets/icons/courses/teacher-stroke-rounded 1.svg"
import priceIcon from "../../../../../assets/icons/courses/filter/money-04-stroke-rounded 2.svg"
import dateIcon from "../../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import { useState } from "react"
import SliderImport from "multi-range-slider-react";
import DatePickerImport from "react-multi-date-picker"

const CoursesFilter = () => {

    const MultiRangeSlider = SliderImport.default ?? SliderImport

    const DatePicker = DatePickerImport.default ?? DatePickerImport

    const [minPrice, setMinPrice] = useState(0)

    const [maxPrice, setMaxPrice] = useState(10000000)

    const [dateRange, setDateRange] = useState([null , null])

    const [startDate , endDate] = dateRange

    const handlePrice = (e) => {
        setMinPrice(e.minValue);
        setMaxPrice(e.maxValue);
    }

    return (
        <div className="w-[20%] h-max py-5 flex flex-col items-center gap-5 bg-(--color-Footer) rounded-4xl">

            {/* search */}
            <div className="w-[90%]">
                <label htmlFor="searchBox" className="flex items-center gap-2">
                    <img src={searchIconLight} className="w-[11%]" />
                    جست‌جو دوره
                </label>
                <input 
                    type="search" 
                    name="searchQuery" 
                    id="searchBox" 
                    placeholder=" جست جو کنید ... "
                    className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]"
                />
            </div>

            {/* category */}
            <div className="w-[90%]">
                <label htmlFor="courseCategory" className="flex items-center gap-2">
                    <img src={catIcon} className="w-[11%]" />
                    دسته‌بندی
                </label>
                <select name="category" id="courseCategory" className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]">
                    <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                    <option value="برنامه نویسی"> برنامه نویسی </option>
                    <option value="طراحی سایت"> طراحی سایت </option>
                </select>
            </div>

            {/* level */}
            <div className="w-[90%]">
                <label htmlFor="courseLevel" className="flex items-center gap-2">
                    <img src={levelIcon} className="w-[11%]" />
                    سطح آموزشی
                </label>
                <select name="level" id="courseLevel" className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]">
                    <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                    <option value=" مبتدی "> مبتدی </option>
                    <option value=" پیشرفته "> پیشرفته </option>
                </select>
            </div>

            {/* teachers */}
            <div className="w-[90%]">
                <label htmlFor="courseTeachers" className="flex items-center gap-2">
                    <img src={teachersIcon} className="w-[11%]" />
                    اساتید
                </label>
                <input 
                    type="search" 
                    name="teachers" 
                    id="courseTeachers" 
                    placeholder=" جست جو کنید ... "
                    className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]"
                />
            </div>

            {/* price */}
            <div className="w-[90%]" dir="ltr">
                <label htmlFor="courseTeachers" className="flex items-center gap-2" dir="rtl">
                    <img src={priceIcon} className="w-[11%]" />
                    قیمت
                    <div className="flex justify-between items-center min-w-2/3">
                        <div className="flex">
                            <p className="text-(--color-body)"> تا </p>
                            {maxPrice}
                        </div>
                        <div className="flex">
                            <p className="text-(--color-body)"> از </p>
                            {minPrice}
                        </div>
                    </div>
                </label>
                <MultiRangeSlider
                    min={0}
                    max={10000000}
                    step={10000}
                    minValue={minPrice}
                    maxValue={maxPrice}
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

            {/* date */}
            <div className="w-[90%]">
                <label htmlFor="courseTeachers" className="flex items-center gap-2">
                    <img src={dateIcon} className="w-[11%]" />
                    تاریخ برگزاری
                </label>
            </div>
        </div>
    )
}

export {CoursesFilter}