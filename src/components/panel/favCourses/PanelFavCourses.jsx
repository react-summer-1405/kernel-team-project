import { useState } from "react"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { CourseDateFilter } from "../../landing/courses/content/filter/date/CourseDateFilter"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { PanelFavCourseRow } from "./PanelFavCourseRow"

const PanelFavCourses = () => {

    const [courseList] = useState([
        {id:1,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:2,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:3,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:4,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:5,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:6,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:7,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:8,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:9,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:10,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:11,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
        {id:12,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000},
    ])

    const perPage = 5
    const [pageNumber, setPageNumber] = useState(0)

    const pageCount = Math.ceil(courseList.length / perPage)
    const currentCourses = courseList.slice(pageNumber * perPage, (pageNumber + 1) * perPage)

    const handlePageClick = (event) => {
        setPageNumber(event.selected)
    }

    const handleSearchValue = (value) => {
        console.log(value)
    }

    const handleStartDateValue = (value) => {
        console.log(value)
    }

    const handleEndDateValue = (value) => {
        console.log(value)
    }

    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">

            <div className="w-full p-4 rounded-2xl ">

                <div className="text-3xl mb-8">
                    علاقه‌مندی دوره
                </div>

                {/* filter */}
                <div className="flex items-center gap-2 w-full ">
                    <div className="w-80">
                        <PanelSearchFilter label="جست جو دوره" handleSearchValue={handleSearchValue}/>
                    </div>

                    <div className="w-80">
                        <CourseDateFilter handleStartDateValue={handleStartDateValue} handleEndDateValue={handleEndDateValue} />
                    </div>
                </div>

                {/* list guide */}
                <div 
                    className="
                        w-full h-13 px-4 
                        bg-white dark:bg-(--color-primary-soft) text-(--color-body) 
                        rounded-2xl my-5 
                        flex items-center justify-between gap-2
                    "
                >
                    <div className="w-12">
                        #
                    </div>

                    <div className="w-40">
                        نام دوره
                    </div>

                    <div className="w-45">
                        استاد دوره
                    </div>

                    <div className="w-45">
                        شروع دوره
                    </div>

                    <div className="w-50">
                        قیمت دوره
                    </div>

                    <div className="w-36"></div>
                </div>

                {/* list */}
                <div className="h-fit max-w-full rounded-2xl p-4 flex flex-col items-center gap-2">
                    {currentCourses?.map((item) => (
                        <PanelFavCourseRow key={item?.id} course={item}/>
                    ))}
                </div>

                {/* pagination */}
                <div className="flex justify-center">
                    <ListsPagination pageCount={pageCount} handlePageClick={handlePageClick} />
                </div>
            </div>
        </div>
    )
}

export {PanelFavCourses}