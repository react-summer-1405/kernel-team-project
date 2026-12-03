import courseIcon from "../../../../assets/icons/courses/course-svgrepo-com.svg"
import { useTranslation } from "react-i18next"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { clearCompare, toggleCompare } from "../../../../hooks/redux/CompareSlice"

const CourseUpperPart = ({upperProps , coursesStyleType}) => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const navigate = useNavigate()

    const compareIds = useSelector((state) => state.compare.compareIds)

    const {
        courseId ,
        picture , 
        category , 
        level , 
        courseLvlId ,
        isLive
    } = upperProps

    const isSelected = compareIds.includes(courseId)

    const handleCompare = (e) => {
        e.stopPropagation()

        if (isSelected) {
            dispatch(toggleCompare(courseId))
            return
        }

        if (compareIds.length === 1) {
            navigate(`/compare/${compareIds[0]}/${courseId}`)
            dispatch(clearCompare())
            return
        }

        dispatch(toggleCompare(courseId))
        toast(t("compare.selectOneMore") , { id: "compare" })
    }

    return (
        <div 
            className={`
                ${coursesStyleType ? "w-[60%] h-65" : "w-full h-55 "}
                flex justify-center items-center
                bg-(--color-boxCard) rounded-3xl 
                relative overflow-hidden 
                text-[12px] text-white text-center
                shadow-[inset_0_-20px_15px_#5454541A]
            `}
        >

            {/* compare */}
            <button
                type="button"
                title={t("compare.title")}
                onClick={handleCompare}
                className={`
                    w-8 h-8 z-10 cursor-pointer transition-all
                    flex items-center justify-center rounded-full
                    absolute top-3 left-3
                    ${isSelected ? "bg-(--color-primary) text-white" : "bg-white/80 text-(--color-heading)"}
                `}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 7h13M16 3l4 4-4 4M17 17H4M8 13l-4 4 4 4" />
                </svg>
            </button>

            <img src={picture == "" ? courseIcon : picture} className="w-[90%]"/>

            <div 
                className="
                    h-fit w-fit transition-all
                    flex items-center justify-center gap-2 
                    absolute top-[-30%] right-[5%]
                    group-hover:top-[4%] duration-300
                "
            >
                {/* category */}
                <div 
                    className={`
                        px-2.5 py-1 truncate max-w-40
                        ${
                            courseLvlId == "a17a1f11-e345-46a6-993b-bdea5d86570b" ? 
                            `bg-(--color-PartCard2)` : 
                            `bg-(--color-PartCard)`
                        } 
                        rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
                    `}
                > 
                    {category} 
                </div>
                {/* level */}
                <div 
                    className={`
                        px-2.5 py-1 truncate max-w-30
                        ${
                            courseLvlId == "a17a1f11-e345-46a6-993b-bdea5d86570b" ? 
                            `bg-(--color-PartCard2)` : 
                            `bg-(--color-PartCard)`
                        } 
                        rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
                    `}
                > 
                    {level} 
                </div>
            </div>

            {isLive && <div 
                className="
                    h-fit w-fit px-2.5 py-0.5 
                    flex justify-center items-center gap-1
                    bg-(--color-liveBox) rounded-4xl 
                    shadow-[0_6px_3px_#6B6B6B1A] text-(--color-danger)
                    absolute bottom-3 right-3
                "
            >
                <div className="w-2 h-2 rounded-full bg-(--color-danger) animate-bounce"></div>
                {t("coursePackage.live")}
            </div>}
        </div>
    )
}

export {CourseUpperPart}