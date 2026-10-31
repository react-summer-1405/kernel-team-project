import { useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { PanelFavNewsRow } from "./PanelFavNewsRow"
import { favNewsGrid } from "../common/listGrid/listGrid"
import { getMyFavoriteNews } from "../../../services/api/get-data/GetMyFavoriteNews"
import { Loading } from "../../common/loading/Loading"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const PanelFavNews = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const { data, isPending, isError } = useQuery({
        queryKey: ["favNews"],
        queryFn: getMyFavoriteNews,
    })

    const newsList = data?.myFavoriteNews ?? []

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
        <div ref={layoutRef} className="w-full h-fit py-4 mt-5 flex flex-col gap-5">

            <div className="w-full lg:p-4">

                <PanelFilterBox title="علاقه‌مندی مقالات">
                    <div className="w-full lg:w-80">
                        <PanelSearchFilter label="جستجو اخبار یا مقالات" handleSearchValue={handleSearchValue} />
                    </div>

                    <div className="w-full lg:w-80">
                        <PanelDateFilter label="تاریخ انتشار" handleDateValue={handleDateValue} />
                    </div>
                </PanelFilterBox>

                <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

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

                    <div className="flex flex-col gap-3 lg:gap-2 lg:mt-4">
                        {isPending ? (
                            <Loading />
                        ) : isError ? (
                            <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">مشکلی پیش آمده است</p>
                        ) : (
                            currentNews.map((item) => (
                                <PanelFavNewsRow key={item.id} news={item}/>
                            ))
                        )}
                    </div>

                    <div className="flex justify-center">
                        <ListsPagination pageCount={pageCount} handlePageClick={handlePageClick} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export {PanelFavNews}