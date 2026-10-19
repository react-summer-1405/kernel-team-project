import { useQuery } from "@tanstack/react-query"
import { Fragment, useEffect, useState } from "react"
import { CoursePackage } from "../../common/coursePackage/CoursePackage"
import toast from "react-hot-toast"
import { getCoursesTop } from "../../../services/api/get-data/GetCoursesTop"

const HomeCoursesList = () => {

    const [coursesCount] = useState(4)

    const params ={
        Count : coursesCount? coursesCount : undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["topCoursesList" , params],
        queryFn: () => getCoursesTop(params),
    })

    useEffect(() => {
        if (isError) toast.error("خطایی در دریافت لیست کورس ها رخ داده است")
    }, [isError , data])

    return (
        <Fragment>

            {/* title */}
            <div className="flex flex-col items-center gap-4 mt-30 ">
                <h1 className="text-4xl font-bold">
                    محبوب ترین دوره ها
                </h1>
                <span className="text-[#787878]">
                    دوره هایی که بین دانشجو های ما محبوبیت بالایی داشتند
                </span>
            </div>

            {isPending && <div className="w-30 h-30 mt-16 mx-auto rounded-full border-b-6 border-dotted animate-spin"></div>}
            <div 
                dir="rtl"
                className={`
                    w-full h-max my-6 
                    flex flex-row
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                {data?.map((course) => (
                    <CoursePackage key={course.courseId} courseDetail={course}/>
                ))}
            </div>
        </Fragment>
    )
}

export {HomeCoursesList}