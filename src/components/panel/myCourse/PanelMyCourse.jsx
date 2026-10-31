import { useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { PanelMyCourseRow } from "./PanelMyCourseRow"
import { gridCols } from "./myCourseGrid"
import { getMyCourses } from "../../../services/api/get-data/GetMyCourses"
import { Loading } from "../../common/loading/Loading"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const PanelMyCourse = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const perPage = 5
    const [pageNumber, setPageNumber] = useState(0)

    const params = {
        PageNumber: pageNumber + 1,
        RowsOfPage: perPage,
        SortingCol: "DESC",
        SortType: "LastUpdate",
        Query: "",
    }

    const { data, isPending, isError } = useQuery({
        queryKey: ["myCourses", params],
        queryFn: () => getMyCourses(params),
    })

    console.log(data)

    const currentCourses = data?.listOfMyCourses ?? []
    const pageCount = Math.ceil((data?.totalCount ?? 0) / perPage)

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

                <PanelFilterBox title="دوره من">
                    <div className="w-full lg:w-80">
                        <PanelSearchFilter label="جستجو دوره" handleSearchValue={handleSearchValue} />
                    </div>

                    <div className="w-full lg:w-80">
                        <PanelDateFilter label="تاریخ برگزاری" handleDateValue={handleDateValue} />
                    </div>
                </PanelFilterBox>

                <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

                    <div
                        className={`
                            hidden
                            w-full h-13
                            bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                            rounded-2xl
                            ${gridCols}
                        `}
                    >
                        <div className="mr-2">#</div>
                        <div>نام دوره</div>
                        <div>استاد دوره</div>
                        <div>شروع دوره</div>
                        <div>قیمت دوره</div>
                        <div>وضعیت پرداختی</div>
                        <div></div>
                    </div>

                    <div className="flex flex-col gap-3 lg:gap-2 lg:mt-4">
                        {isPending ? (
                            <Loading />
                        ) : isError ? (
                            <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">مشکلی پیش آمده است</p>
                        ) : currentCourses.length === 0 ? (
                            <p className="text-lg text-(--color-body) mx-auto my-20 w-fit">هنوز دوره‌ای ندارید</p>
                        ) : (
                            currentCourses.map((item) => (
                                <PanelMyCourseRow key={item.id} course={item}/>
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

export {PanelMyCourse}