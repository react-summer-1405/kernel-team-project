import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { myReserveGrid } from "../common/listGrid/listGrid"
import { PanelMyReserveRow } from "./PanelMyReserveRow"
import { getCoursesList } from "../../../services/api/get-data/CoursesList"
import { getCourseReserve } from "../../../services/api/get-data/GetCourseReserve"
import { Loading } from "../../common/loading/Loading"

const PanelMyReserve = () => {

    const { data, isPending, isError } = useQuery({
        queryKey: ["courseReserve"],
        queryFn: getCourseReserve,
    })

    const coursesList = useQuery({
    queryKey: ["reserveCoursesCost"],
    queryFn: () => getCoursesList({ RowsOfPage: 1000 }),
})

const reserveList = (data ?? []).map((item) => ({
    ...item,
    cost: item.cost ?? coursesList.data?.courseFilterDtos?.find((course) => course.courseId === item.courseId)?.cost,
    status: item.accept ? "approved" : "pending",
}))

    // const reserveList = (data ?? []).map((item) => ({
    //     ...item,
    //     status: item.accept ? "approved" : "pending",
    // }))

    const [statusFilter, setStatusFilter] = useState(null)

    const filteredList = statusFilter
        ? reserveList.filter((item) => item.status === statusFilter)
        : reserveList

    const perPage = 5
    const [pageNumber, setPageNumber] = useState(0)

    const pageCount = Math.ceil(filteredList.length / perPage)
    const currentReserves = filteredList.slice(pageNumber * perPage, (pageNumber + 1) * perPage)

    const handlePageClick = (event) => {
        setPageNumber(event.selected)
    }

    const handleSearchValue = (value) => {
        console.log(value)
    }

    const handleDateValue = (dates) => {
        console.log(dates)
    }

    const handleStatusFilter = (status) => {
        setStatusFilter(status)
        setPageNumber(0)
    }

    const handleClearFilter = () => {
        setStatusFilter(null)
        setPageNumber(0)
    }

    const chipClass = (isActive) => `
        h-9 px-4 rounded-full text-sm border-2 cursor-pointer transition-colors
        ${isActive
            ? "bg-(--color-primary) border-(--color-primary) text-white"
            : "border-(--color-body) text-(--color-heading) dark:text-white"}
    `

    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">

            <div className="my-reserved-courses w-full lg:p-4">

                <PanelFilterBox title="رزرو من">
                    <div className="w-full lg:w-80">
                        <PanelSearchFilter label="جستجو دوره" handleSearchValue={handleSearchValue} />
                    </div>

                    <div className="w-full lg:w-80">
                        <PanelDateFilter label="تاریخ برگزاری" handleDateValue={handleDateValue} />
                    </div>

                    <div className="lg:h-12 flex flex-wrap items-center gap-3">
                        <span className="text-(--color-body)">ترتیب</span>

                        <button
                            type="button"
                            onClick={() => handleStatusFilter("approved")}
                            className={chipClass(statusFilter === "approved")}
                        >
                            تایید شده
                        </button>

                        <button
                            type="button"
                            onClick={() => handleStatusFilter("pending")}
                            className={chipClass(statusFilter === "pending")}
                        >
                            در انتظار ادمین
                        </button>

                        {statusFilter && (
                            <>
                                <div className="w-px h-6 bg-(--color-body3)"></div>

                                <button
                                    type="button"
                                    onClick={handleClearFilter}
                                    className="h-9 px-4 rounded-full text-sm border-2 border-red-400 text-red-500 cursor-pointer"
                                >
                                    ✕ حذف
                                </button>
                            </>
                        )}
                    </div>
                </PanelFilterBox>

                <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

                    <div
                        className={`
                                hidden
                                w-full h-13
                                bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                                rounded-2xl
                            ${myReserveGrid}
                        `}
                    >
                        <div className="mr-2">#</div>
                        <div>نام دوره</div>
                        <div>استاد دوره</div>
                        <div>شروع دوره</div>
                        <div>قیمت دوره</div>
                        <div>وضعیت ثبت نام</div>
                        <div></div>
                    </div>

                    <div className="my-reserved-courses-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
                        {isPending ? (
                            <Loading />
                        ) : isError ? (
                            <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">مشکلی پیش آمده است</p>
                        ) : (
                            currentReserves.map((item) => (
                                <PanelMyReserveRow key={item.id} reserve={item} />
                            ))
                        )}
                    </div>

                    <div className="flex justify-center">
                        <ListsPagination key={statusFilter} pageCount={pageCount} handlePageClick={handlePageClick} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export {PanelMyReserve}