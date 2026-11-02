import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { getCoursesList } from "../../../../services/api/get-data/CoursesList"
import { CoursePackage } from "../../../common/coursePackage/CoursePackage"
import titleLine from "../../../../assets/icons/teacher/line-6.svg"

const TeacherDetailCourses = ({teacherId}) => {

    const params = {
        TeacherId: teacherId ? teacherId : undefined,
        RowsOfPage: 8,
        PageNumber: 1,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["teacherCourses" , params],
        queryFn: () => getCoursesList(params),
    })

    useEffect(() => {
        if (isError) toast.error("مشکلی در یافتن دوره های استاد پیش آمده")
        console.log(data)
    }, [isError , data])

    return (
                <div className="w-[95%] mx-auto my-16 flex flex-col items-center gap-12" dir="rtl">

            <div className="relative w-fit">
                <h2 className="text-3xl font-[iranYekanBold]">
                    دوره های استاد
                </h2>
                <img src={titleLine} className="absolute bottom-4 right-0 w-[70%]" />
            </div>

            {isPending && <div className="w-30 h-30 mx-auto rounded-full border-b-6 border-dotted animate-spin"></div>}

            <div className="w-full flex flex-wrap justify-center gap-6">
                {data?.courseFilterDtos?.map((course) => (
                    <CoursePackage key={course?.courseId} courseDetail={course}/>
                ))}
            </div>

            {!isPending && data?.courseFilterDtos?.length === 0 &&
                <span className="text-(--color-body)">
                    این استاد هنوز دوره ای ندارد
                </span>
            }
        </div>
    )
}

export {TeacherDetailCourses}