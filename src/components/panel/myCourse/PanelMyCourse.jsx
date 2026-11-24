import { useEffect, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { PanelMyCourseRow } from "./PanelMyCourseRow"
import { gridCols } from "./myCourseGrid"
import { getMyCourses } from "../../../services/api/get-data/GetMyCourses"
import { Loading } from "../../common/loading/Loading"
import { useSearchParams } from "react-router-dom"
import { coursePaymentTwoStep } from "../../../services/api/patch-data/CoursePayment"
import toast from "react-hot-toast"

const PanelMyCourse = () => {

    const [searchParams] = useSearchParams()

    const authority = searchParams.get("Authority")

    const status = searchParams.get("Status")

    const reserveId = sessionStorage.getItem("reserveId")

    const queryClient = useQueryClient()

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

    // payment
    const coursePaymentStepTwo = useMutation({
        mutationFn: (data) => {
            return coursePaymentTwoStep(data?.reserveId, {Authority: data?.authority})
        },
        onSuccess: () => {
            toast.success("پرداخت انجام شد")
            queryClient.invalidateQueries({ queryKey: ["courseReserve" , "coursesList"] })
            sessionStorage.removeItem("reserveId")
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (coursePaymentStepTwo?.isPending) toast("درحال بارگذاری") 
    }, [coursePaymentStepTwo])
    

    useEffect(() => {
        if (authority && reserveId && status === "OK" && !coursePaymentStepTwo?.isPending) {
            coursePaymentStepTwo?.mutate({
                reserveId,
                authority
            })
            console.log(reserveId)
        }
        // console.log(authority)
    }, [reserveId , authority , status])
    

    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">

            <div className="all-of-my-courses-page w-full lg:p-4">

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

                    <div className="my-courses-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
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