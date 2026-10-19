import { Fragment, useEffect, useState } from "react"
import { CoursePackage } from "../../../../common/coursePackage/CoursePackage"
import { useQuery } from "@tanstack/react-query"
import { getCoursesList } from "../../../../../services/api/get-data/CoursesList"
import toast from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import { setTotalPages } from "../../../../../hooks/redux/PaginationSlice"
// import { setCoursesData } from "../../../../../hooks/redux/CourseSlice"

const CoursesList = ({coursesStyleType}) => {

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
        CostDown : courseFilter?.minPrice? courseFilter?.minPrice: undefined,
        CostUp : courseFilter?.maxPrice? courseFilter?.maxPrice: undefined,
        // TechCount : TechCount? TechCount: undefined,
        ListTech : courseFilter?.categoryValue? courseFilter?.categoryValue: undefined,
        courseLevelId : courseFilter?.levelValue? courseFilter?.levelValue: undefined,
        // CourseTypeId : CourseTypeId? CourseTypeId: undefined,
        StartDate : courseFilter?.fromDate? courseFilter?.fromDate: undefined,
        EndDate : courseFilter?.toDate? courseFilter?.toDate: undefined,
        TeacherId : courseFilter?.teacherValue? courseFilter?.teacherValue: undefined,
        PageNumber : pageNumber? pageNumber: undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["coursesList" , params],
        queryFn: () => getCoursesList(params),
    })

    useEffect(() => {
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(data , isPending , isError , courseFilter?.categoryValue)
    }, [isPending , isError , data , courseFilter])
    

    useEffect(() => {
        dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)))
    }, [pageNumber , RowsOfPage , data , dispatch])
    
    const searchedCourses = data?.courseFilterDtos?.filter((courses) => 
        courses.title?.toLowerCase().includes(courseFilter.searchValue?.toLowerCase())
    )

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
                {searchedCourses?.map((course) => (
                    <CoursePackage key={course.courseId} courseDetail={course} coursesStyleType={coursesStyleType}/>
                ))}
            </div>
        </Fragment>
    )
}

export {CoursesList}