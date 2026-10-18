import { Fragment, useEffect, useState } from "react"
import { CoursePackage } from "../../../../common/coursePackage/CoursePackage"
import { useQuery } from "@tanstack/react-query"
import { getCoursesList } from "../../../../../services/api/get-data/CoursesList"
import toast from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import { setTotalPages } from "../../../../../hooks/redux/PaginationSlice"
// import { setCoursesData } from "../../../../../hooks/redux/CourseSlice"

const CoursesList = () => {

    // const coursesList = [
    //     {id:1 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:4 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:2 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:4.5 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:3 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:3 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:4 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:4.2 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:5 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:4.3 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:6 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:1 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:7 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:5 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:8 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:4 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:9 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:2 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:10 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:3.3 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:11 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:2.7 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:12 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:3.5 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:13 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:3.8 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:14 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:1.5 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:15 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:4.6 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:16 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:3.2 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:17 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:4.1 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:18 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:2.2 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:19 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:4.9 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:20 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"پیشرفته" , rate:2.8 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:21 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:3.2 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:true , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    //     {id:22 , name:"ری‌اکت جی‌اس" , picture:"" , category:"برنامه نویسی" , level:"مبتدی" , rate:1 , master:"محسن اسفندیاری , مهدی اصغری" , time:14050220 , status:"شروع" , isLive:false , students:80 , price:1800000 , like:20 , dislike:5 , description:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های م..."},
    // ]

    const dispatch = useDispatch()

    const [RowsOfPage] = useState(9)

    const pageNumber = useSelector((state) => state.pagination.pageNumber)

    const courseFilter = useSelector((state) => state.courseFilter)

    const courseSort = useSelector((state) => state.courseSort?.sortType)

    const params ={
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
        courses.title?.includes(courseFilter.searchValue)
    )

    return (
        <Fragment>
            {isPending && <div className="w-30 h-30 mt-16 mx-auto rounded-full border-b-6 border-dotted animate-spin"></div>}
            <div className="w-full h-max my-6 flex flex-row flex-wrap gap-5 justify-center items-center">
                {searchedCourses?.map((course) => (
                    <CoursePackage key={course.courseId} courseDetail={course}/>
                ))}
            </div>
        </Fragment>
    )
}

export {CoursesList}