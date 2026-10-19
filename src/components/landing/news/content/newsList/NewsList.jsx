import { Fragment, useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import { setTotalPages } from "../../../../../hooks/redux/PaginationSlice"
import { getNewsFilterPage } from "../../../../../services/api/get-data/GetNews"
import { NewsPackage } from "../../../../common/newsPackage/NewsPakage"
// import { setCoursesData } from "../../../../../hooks/redux/CourseSlice"

const NewsList = ({coursesStyleType}) => {

    const dispatch = useDispatch()

    const [RowsOfPage] = useState(9)

    const pageNumber = useSelector((state) => state.pagination.pageNumber)

    const courseFilter = useSelector((state) => state.courseFilter)

    const courseSort = useSelector((state) => state.courseSort?.sortType)

    const params = {
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
        // SortingCol : SortingCol? SortingCol : undefined,
        SortType : courseSort? courseSort: undefined,
        Query : courseFilter.searchValue? courseFilter.searchValue: undefined,
        PageNumber : pageNumber? pageNumber: undefined,
        // NewsCategoryId : NewsCategoryId? NewsCategoryId: undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["coursesList" , params],
        queryFn: () => getNewsFilterPage(params),
    })

    useEffect(() => {
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(data , isPending , isError , courseFilter?.categoryValue)
    }, [isPending , isError , data , courseFilter])
    

    useEffect(() => {
        dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)))
    }, [pageNumber , RowsOfPage , data , dispatch])
    

    return (
        <Fragment>
            {isPending && <div className="w-30 h-30 mt-16 mx-auto rounded-full border-b-6 border-dotted animate-spin"></div>}
            <div 
                className={`
                    w-full h-max my-6 
                    flex ${coursesStyleType ? "flex-col" : "flex-row"}
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                {data?.news?.map((news) => (
                    <NewsPackage key={news.id} courseDetail={news} coursesStyleType={coursesStyleType}/>
                ))}
            </div>
        </Fragment>
    )
}

export {NewsList}