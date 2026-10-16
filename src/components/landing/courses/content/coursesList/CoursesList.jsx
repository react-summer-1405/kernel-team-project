import { Fragment, useEffect, useRef, useState } from "react"
import { CoursePackage } from "../../../../common/coursePackage/CoursePackage"
import { ListsPagination } from "../../../../common/pagination/ListsPagination"
import { useQuery } from "@tanstack/react-query"
import { getCoursesList } from "../../../../../services/api/get-data/CoursesList"
import toast from "react-hot-toast"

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

    const toastId = useRef(null)

    const [rowsOfPage] = useState(9)

    const [coursesPageNumber, setCoursesPageNumber] = useState()

    const [totalPage, setTotalPage] = useState();

    const {coursesList , isPending , isError} = useQuery({
        queryKey:["coursesList"],
        queryFn: getCoursesList,
    })
    
    console.log(coursesList)

    const listData = ()  => {
        setTotalPage(Math.ceil(coursesList?.length / rowsOfPage));
    }

    useEffect(() => {
        if (isPending) {
            toastId.current = toast.loading("در حال بارگذاری...")
        } else if (toastId.current) {
            toast.dismiss(toastId.current)
            toastId.current = null
        }
        if (isPending) {
            <p>"در حال بارگذاری"</p> 
        }
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(coursesList , isPending , isError)
    }, [isPending , isError , coursesList])
    

    useEffect(() => {
        listData()
    }, [coursesPageNumber , rowsOfPage])

    const handlePageClick = (event) => {
        setCoursesPageNumber(event.selected + 1);
    };

    return (
        <Fragment>
            <div className="w-full h-max my-6 flex flex-row flex-wrap gap-5 justify-center items-center">
                {/* {coursesList.map((course) => (
                    <CoursePackage key={course.id} courseDetail={course}/>
                ))} */}
            </div>

            <div className={` ${totalPage === 0 ? "hidden" : ""}`}>
                {totalPage === 0 ? (
                    ""
                ) : (
                    <ListsPagination
                        handlePageClick={handlePageClick}
                        pageCount={totalPage}
                    />
                )}
            </div>
        </Fragment>
    )
}

export {CoursesList}