import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg"

const getDescription = (course) => {
    if (course?.miniDescribe) return course.miniDescribe

    try {
        const parsed = JSON.parse(course?.describe)
        const block = parsed.blocks.find((item) => item.type === "paragraph")
        return block?.data?.text.replace(/<[^>]*>/g , "") || ""
    } catch {
        return course?.describe || ""
    }
}

const CompareHeader = ({courses}) => {

    const { t } = useTranslation()

    const navigate = useNavigate()

    return (
        <section className="flex flex-col items-center gap-8">
            <h1 className="text-3xl">{t("compare.title")}</h1>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                {courses.map((course) => (
                    <div
                        key={course?.courseId}
                        onClick={() => navigate(`/courses/${course?.courseId}`)}
                        className="
                            p-4 flex items-center gap-4 cursor-pointer
                            border-2 border-gray-200 rounded-3xl
                            bg-(--color-Footer) dark:bg-(--color-body2)
                        "
                    >
                        <img
                            src={course?.imageAddress || defaultCourseImage}
                            className="w-24 h-24 rounded-2xl object-cover"
                        />

                        <div className="flex flex-col gap-1 min-w-0">
                            <h2 className="text-xl truncate">{course?.title}</h2>
                            <p className="text-sm text-(--color-body) line-clamp-2">{getDescription(course)}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export {CompareHeader}