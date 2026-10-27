import { useState } from "react"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { PanelFavNewsRow } from "./PanelFavNewsRow"
import { favNewsGrid } from "../common/listGrid/listGrid"

const PanelFavNews = () => {

    const [newsList] = useState([
        {id:1, title:"ری‌اکت جی‌اس", about:"آموزش صد کتابخانه پرطرفدار...", publisher:"مهدی اصغری", date:"25 اردیبهشت 1403"},
        {id:2, title:"ری‌اکت جی‌اس", about:"آموزش صد کتابخانه پرطرفدار...", publisher:"مهدی اصغری", date:"25 اردیبهشت 1403"},
        {id:3, title:"ری‌اکت جی‌اس", about:"آموزش صد کتابخانه پرطرفدار...", publisher:"مهدی اصغری", date:"25 اردیبهشت 1403"},
        {id:4, title:"ری‌اکت جی‌اس", about:"آموزش صد کتابخانه پرطرفدار...", publisher:"مهدی اصغری", date:"25 اردیبهشت 1403"},
        {id:5, title:"ری‌اکت جی‌اس", about:"آموزش صد کتابخانه پرطرفدار...", publisher:"مهدی اصغری", date:"25 اردیبهشت 1403"},
        {id:6, title:"ری‌اکت جی‌اس", about:"آموزش صد کتابخانه پرطرفدار...", publisher:"مهدی اصغری", date:"25 اردیبهشت 1403"},
    ])

    const perPage = 5
    const [pageNumber, setPageNumber] = useState(0)

    const pageCount = Math.ceil(newsList.length / perPage)
    const currentNews = newsList.slice(pageNumber * perPage, (pageNumber + 1) * perPage)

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

                <PanelFilterBox title="علاقه‌مندی مقالات">
                    <div className="w-full lg:w-80">
                        <PanelSearchFilter label="جستجو اخبار یا مقالات" handleSearchValue={handleSearchValue} />
                    </div>

                    <div className="w-full lg:w-80">
                        <PanelDateFilter label="تاریخ انتشار" handleDateValue={handleDateValue} />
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
                            ${favNewsGrid}
                        `}
                    >
                        <div className="mr-2">#</div>
                        <div>عنوان</div>
                        <div>درباره مقاله</div>
                        <div>منتشر کننده</div>
                        <div>تاریخ انتشار</div>
                        <div></div>
                    </div>

                    {/* list */}
                    <div className="flex flex-col gap-3 lg:gap-2 lg:mt-4">
                        {currentNews?.map((item) => (
                            <PanelFavNewsRow key={item.id} news={item}/>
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

export {PanelFavNews}