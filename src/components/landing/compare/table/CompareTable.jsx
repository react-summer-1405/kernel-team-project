import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

const CompareTable = ({courses}) => {

    const { t , i18n } = useTranslation()

    const navigate = useNavigate()

    const isFa = i18n.resolvedLanguage === "fa"

    const formatDate = (date) => {
        if (!date) return "-"

        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US" , {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    const formatNumber = (number) => {
        return Number(number ?? 0).toLocaleString(isFa ? "fa-IR" : "en-US")
    }

    const rows = [
        { label: t("compare.rows.teacher") , getValue: (course) => course?.teacherName },
        { label: t("compare.rows.price") , getValue: (course) => `${formatNumber(course?.cost)} ${t("coursePackage.currency")}` },
        { label: t("compare.rows.level") , getValue: (course) => course?.courseLevelName },
        { label: t("compare.rows.status") , getValue: (course) => course?.courseStatusName },
        { label: t("compare.rows.capacity") , getValue: (course) => formatNumber(course?.capacity) },
        { label: t("compare.rows.students") , getValue: (course) => formatNumber(course?.studentCount) },
        { label: t("compare.rows.rate") , getValue: (course) => formatNumber(course?.currentRate) },
        { label: t("compare.rows.like") , getValue: (course) => formatNumber(course?.likeCount) },
        { label: t("compare.rows.dislike") , getValue: (course) => formatNumber(course?.dissLikeCount) },
        { label: t("compare.rows.start") , getValue: (course) => formatDate(course?.startTime) },
        { label: t("compare.rows.end") , getValue: (course) => formatDate(course?.endTime) },
    ]

    return (
        <section className="flex flex-col gap-6">
            <div className="w-full overflow-x-auto rounded-3xl border-2 border-gray-200">
                <table className="w-full text-center">
                    <thead className="bg-(--color-primary) text-white">
                        <tr>
                            <th className="p-4">{t("compare.feature")}</th>
                            {courses.map((course) => (
                                <th key={course?.courseId} className="p-4">{course?.title}</th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.label} className="border-t border-gray-200">
                                <td className="p-4 text-(--color-body)">{row.label}</td>
                                {courses.map((course) => (
                                    <td key={course?.courseId} className="p-4">
                                        {row.getValue(course) || "-"}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <button
                type="button"
                onClick={() => navigate("/courses")}
                className="w-fit px-6 py-2 rounded-4xl bg-(--color-primary) text-white cursor-pointer"
            >
                {t("compare.back")}
            </button>
        </section>
    )
}

export {CompareTable}