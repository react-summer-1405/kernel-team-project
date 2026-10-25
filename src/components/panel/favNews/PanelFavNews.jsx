import { useState } from "react"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { PanelFavNewsRow } from "./PanelFavNewsRow"
import { NewsDateFilter } from "../../landing/news/content/filter/date/NewsDateFilter"

const PanelFavNews = () => {

    const [courseList] = useState([
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
        {id:1,title:"ری‌اکت جی‌اس",teachers:"اموزش صد کتابخانه پرطرف... ، مهدی اصغری",date:"25 اردیبهشت 1403"},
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
                    علاقه‌مندی مقالات
                </div>

                {/* filter */}
                <div className="flex items-center gap-2 w-full ">
                    <div className="w-80">
                        <PanelSearchFilter label="جست جو اخبار یا مقالات" handleSearchValue={handleSearchValue} />
                    </div>

                    <div className="w-80">
                        <NewsDateFilter handleStartDateValue={handleStartDateValue} handleEndDateValue={handleEndDateValue} />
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
                        عنوان
                    </div>

                    <div className="w-45">
                        درباره مقاله
                    </div>

                    <div className="w-45">
                        منتشر کننده
                    </div>

                    <div className="w-50">
                        تاریخ انتشار
                    </div>

                    <div className="w-36"></div>
                </div>

                {/* list */}
                <div className="h-fit max-w-full rounded-2xl p-4 flex flex-col items-center gap-2">
                    {currentCourses?.map((item) => (
                        <PanelFavNewsRow key={item?.id} course={item}/>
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

export {PanelFavNews}