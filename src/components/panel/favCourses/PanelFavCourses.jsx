import { useState } from "react"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { favCoursesGrid } from "../common/listGrid/listGrid"
import { PanelFavCourseRow } from "../../panel/favCourses/PanelFavCourseRow"

const PanelFavCourses = () => {

    const [courseList] = useState([
        {id:1, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
        {id:2, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
        {id:3, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
        {id:4, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
        {id:5, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
        {id:6, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
        {id:7, title:"ری‌اکت جی‌اس", teachers:"محسن اسفندیاری،...", date:"25 اردیبهشت 1403", cost:1800000},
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

    const handleDateValue = (dates) => {
        console.log(dates)
    }

    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">

            <div className="w-full lg:p-4">

                <PanelFilterBox title="علاقه‌مندی دوره">
                    <div className="w-full lg:w-80">
                        <PanelSearchFilter label="جستجو دوره" handleSearchValue={handleSearchValue} />
                    </div>

                    <div className="w-full lg:w-80">
                        <PanelDateFilter label="تاریخ برگزاری" handleDateValue={handleDateValue} />
                    </div>
                </PanelFilterBox>

                {/* white card */}
                <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

                    {/* list guide (desktop only) */}
                    <div
                        className={`
                            hidden
                            w-full h-13
                            bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                            rounded-2xl
                            ${favCoursesGrid}
                        `}
                    >
                        <div className="mr-2">#</div>
                        <div>نام دوره</div>
                        <div>استاد دوره</div>
                        <div>شروع دوره</div>
                        <div>قیمت دوره</div>
                        <div></div>
                    </div>

                    {/* list */}
                    <div className="flex flex-col gap-3 lg:gap-2 lg:mt-4">
                        {currentCourses?.map((item) => (
                            <PanelFavCourseRow key={item.id} course={item}/>
                        ))}
                    </div>

                    {/* pagination */}
                    <div className="flex justify-center">
                        <ListsPagination pageCount={pageCount} handlePageClick={handlePageClick} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export {PanelFavCourses}