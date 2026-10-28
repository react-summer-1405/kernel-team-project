import { useEffect, useState } from "react"
import arrowIcon from "../../../../assets/icons/panel/dashboard/arrow-left-01-stroke-rounded 1.svg"
import { PanelCoursesPackage } from "../../common/coursesPackage/PanelCoursesPackage"
import { PanelDashboardCoursesFilter } from "./filter/PanelDashboardCoursesFilter"
import { useDispatch, useSelector } from "react-redux"
import toast from "react-hot-toast"
import { getCoursesList } from "../../../../services/api/get-data/CoursesList"
import { useQuery } from "@tanstack/react-query"
import { PanelDashboardPagination } from "./pagination/PanelDashboardPagination"
import { setTotalPages } from "../../../../hooks/redux/DashboardPaginationSlice"

const PanelDashboardBottomPart = () => {

    const [isFullScreen, setIsFullScreen] = useState(false)

    const dispatch = useDispatch()

    const [RowsOfPage] = useState(6)

    const pageNumber = useSelector((state) => state.dashboardPagination.pageNumber)

    const courseFilter = useSelector((state) => state.dashboardFilter)

    const params = {
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
        Query : courseFilter.searchValue? courseFilter.searchValue: undefined,
        CostDown : courseFilter?.minPrice? courseFilter?.minPrice: undefined,
        CostUp : courseFilter?.maxPrice? courseFilter?.maxPrice: undefined,
        ListTech : courseFilter?.categoryValue? courseFilter?.categoryValue: undefined,
        courseLevelId : courseFilter?.levelValue? courseFilter?.levelValue: undefined,
        StartDate : courseFilter?.fromDate? courseFilter?.fromDate: undefined,
        EndDate : courseFilter?.toDate? courseFilter?.toDate: undefined,
        TeacherId : courseFilter?.teacherValue? courseFilter?.teacherValue: undefined,
        PageNumber : pageNumber? pageNumber: undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["dashboardCoursesList" , params],
        queryFn: () => getCoursesList(params),
    })

    useEffect(() => {
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(data , isPending , isError)
    }, [isPending , isError , data , courseFilter])

    useEffect(() => {
        dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)))
    }, [pageNumber , RowsOfPage , data , dispatch])

    const searchedCourses = data?.courseFilterDtos?.filter((courses) => 
        courses.title?.toLowerCase().includes(courseFilter.searchValue?.toLowerCase())
    )

    return (
        <div 
            className={`
                ${isFullScreen ? "absolute max-lg:z-60 min-h-full h-fit top-0 right-0 p-4 lg:p-10" : "p-4"}
                w-full transition-all
                rounded-2xl bg-white dark:bg-gray-900
            `}
        >
            
            <div 
                id="top-of-dashboard-courses-list"
                className={`
                    flex  items-center justify-between
                    ${isFullScreen ? "text-xl lg:text-3xl mb-5 lg:mb-8" : "text-lg"}
                `}
            >
                جدیدترین دوره ها
                <div 
                    onClick={() => setIsFullScreen(!isFullScreen)}
                    className={`
                        text-[15px] 
                        cursor-pointer flex items-center
                        ${isFullScreen ? 
                        "border border-(--color-danger) text-(--color-danger) hover:bg-(--color-danger) hover:text-white rounded-4xl transition-colors px-4 py-2" :
                        "text-(--color-primary) "
                    }
                    `}
                >
                    {isFullScreen ? "بستن" : " مشاهده همه "}
                    {!isFullScreen && <img src={arrowIcon} className="h-5" />}
                </div>
            </div>

            {isFullScreen && <PanelDashboardCoursesFilter />}

            {/* list guide */}
            <div 
                className="
                    w-full h-13 px-4 
                    bg-(--color-background3) dark:bg-gray-500 
                    text-(--color-body) dark:text-(--color-body3)
                    rounded-2xl my-5 
                    hidden lg:flex items-center justify-between gap-2
                "
            >

                <div className="w-40">
                    نام دوره
                </div>

                <div className="w-80">
                    درباره دوره
                </div>

                <div className="w-45">
                    اساتید دوره
                </div>

                <div className="w-45">
                    تاریخ برگزاری
                </div>

                <div className="w-50">
                    قیمت دوره
                </div>

                <div className="w-12 h-12 rounded-full"></div>
            </div>

            {/* list */}
            <div 
                className={`
                ${isFullScreen ? "h-fit" : " max-h-93"}
                max-w-full
                rounded-2xl p-0 lg:p-4 mt-3 lg:mt-0
                flex flex-col items-center gap-0 lg:gap-2
            `}
            >
                {isPending ? 
                    <div className="w-40 h-40 rounded-full animate-spin border-b-4 border-dashed mx-auto my-20"></div> : 
                isError ? 
                    <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit"> مشکلی پیش آمده است </p> :
                searchedCourses?.map((item) => (
                    <PanelCoursesPackage key={item?.courseId} course={item}/>
                ))}
            </div>

            {isFullScreen && <PanelDashboardPagination />}
        </div>
    )
}

export {PanelDashboardBottomPart}