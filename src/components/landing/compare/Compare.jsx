import { useQueries } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { Fragment, useEffect } from "react"
import { useTranslation } from "react-i18next"
import toast from "react-hot-toast"
import { Loading } from "../../common/loading/Loading"
import { getCoursesFilterPage } from "../../../services/api/get-data/CoursesDetail"
import { CompareHeader } from "./header/CompareHeader"
import { CompareTable } from "./table/CompareTable"
import { CompareTechnologies } from "./technologies/CompareTechnologies"

const Compare = () => {

    const { t , i18n } = useTranslation()

    const { firstId , secondId } = useParams()

    const results = useQueries({
        queries: [firstId , secondId].map((id) => ({
            queryKey: ["courseDetail" , id],
            queryFn: () => getCoursesFilterPage({ CourseId: id }),
        }))
    })

    const isPending = results.some((result) => result.isPending)
    const isError = results.some((result) => result.isError)
    const courses = results.map((result) => result.data)

    useEffect(() => {
        if (isError) return toast.error(t("compare.error"))
        console.log(courses)
    }, [isError , t])

    return (
        <div dir={i18n.dir()} className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 [&_*]:max-w-full">
            {isPending ?
            <Loading /> :
            <Fragment>
                <CompareHeader courses={courses} />

                <CompareTable courses={courses} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {courses.map((course) => (
                        <CompareTechnologies key={course?.courseId} course={course} />
                    ))}
                </div>
            </Fragment>
            }
        </div>
    )
}

export {Compare}