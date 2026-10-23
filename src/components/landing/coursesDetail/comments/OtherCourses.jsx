import { CoursePackage } from "../../../common/coursePackage/CoursePackage"

export const OtherCourses = ({ courses }) => {
    return (
        <section dir="rtl" className="flex flex-col gap-6 mt-16">
            <h2 className="text-3xl">دوره‌های دیگر</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.isArray(courses) && courses.slice(0, 4).map((course) => (
                    <CoursePackage key={course.courseId} courseDetail={course}/>
                ))}
            </div>
        </section>
    )
}

export default OtherCourses