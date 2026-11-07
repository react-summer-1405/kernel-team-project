import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { CoursePackage } from "../../../common/coursePackage/CoursePackage"
import { getCoursesList } from "../../../../services/api/get-data/CoursesList"

export const OtherCourses = () => {

    const { id } = useParams()

    const { data } = useQuery({
        queryKey: ["otherCourses"],
        queryFn: () => getCoursesList({ RowsOfPage: 5 }),
    })

    const otherCourses = data?.courseFilterDtos
        ?.filter((course) => String(course.courseId) !== String(id))
        .slice(0, 4)
        .sort((courseA , courseB) => {
            return courseB?.likeCount - courseA?.likeCount
        })

    return (
        <section dir="rtl" className="flex flex-col gap-6 mt-16">
            <h2 className="text-3xl">محبوب ترین دوره های ما</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {otherCourses?.map((course) => (
                    <CoursePackage key={course.courseId} courseDetail={course} />
                ))}
            </div>
        </section>
    )
}

export default OtherCourses