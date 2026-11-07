import { Fragment, useEffect, useMemo, useState } from "react"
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

    const newsSort = useSelector((state) => state.courseSort?.sortType)

    const params = {
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
        // SortingCol : SortingCol? SortingCol : undefined,
        // SortType : courseSort? courseSort: undefined,
        Query : courseFilter?.searchValue ? courseFilter?.searchValue: undefined,
        PageNumber : pageNumber ? pageNumber: undefined,
        NewsCategoryId : courseFilter?.categoryValue ? courseFilter?.categoryValue: undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["newsList" , params],
        queryFn: () => getNewsFilterPage(params),
    })

    useEffect(() => {
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(data , isPending , isError , courseFilter?.categoryValue)
    }, [isPending , isError , data , courseFilter])
    

    useEffect(() => {
        dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)))
    }, [pageNumber , RowsOfPage , data , dispatch])


    const handleSort = useMemo(() => {
        const list = data?.news ?? []

        if (newsSort === "") return list

        return [...list].sort((newsA , newsB) => {
            if (newsSort === "newsRate") {
                return newsB.newsRate?.avg - newsA.newsRate?.avg
            }
            else if (newsSort !== "") {
                return newsB[newsSort] - newsA[newsSort]
            }
        })
    }, [data?.news , newsSort])
    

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
                {handleSort?.map((news) => (
                    <NewsPackage key={news?.id} newsDetail={news} coursesStyleType={coursesStyleType}/>
                ))}
            </div>
        </Fragment>
    )
}

export {NewsList}