import { CardsLoading } from "../../common/loading/Loading"
import { useQuery } from "@tanstack/react-query"
import { Fragment, useEffect, useState } from "react"
import { CoursePackage } from "../../common/coursePackage/CoursePackage"
import toast from "react-hot-toast"
import { getCoursesTop } from "../../../services/api/get-data/GetCoursesTop"
import { useTranslation } from "react-i18next"

const HomeCoursesList = () => {

    const { t, i18n } = useTranslation()

    const [coursesCount] = useState(4)

    const params ={
        Count : coursesCount? coursesCount : undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["topCoursesList" , params],
        queryFn: () => getCoursesTop(params),
    })

    useEffect(() => {
        if (isError) toast.error(t("homeCourses.error"))
    }, [isError , data , t])

    return (
        <Fragment>

            {/* title */}
            <div className="flex flex-col items-center gap-4 mt-30 ">
                <h1 className="text-4xl font-bold">
                    {t("homeCourses.title")}
                </h1>
                <span className="text-[#787878]">
                    {t("homeCourses.subtitle")}
                </span>
            </div>

            {isPending && <CardsLoading count={3} />}
            <div 
                dir={i18n.dir()}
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