import { SmallLoading } from "../../../common/loading/Loading"
import { Calendar } from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import arrowIcon from "../../../../assets/icons/panel/dashboard/arrow-left-01-stroke-rounded 1.svg"
import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getMyCourseComments } from "../../../../services/api/get-data/CoursesDetail"
import { getMyNewsComments } from "../../../../services/api/get-data/GetNews"
// import { PanelDashboardCommentCard } from "./PanelDashboardCommentCard"
import { PanelDashboardCommentsModal } from "./PanelDashboardCommentsModal"
import { PanelDashboardProgress } from "./PanelDashboardProgress"
import { CommentCard } from "../../../landing/coursesDetail/comments/CommentCard"
import { NewsCommentCard } from "../../../landing/newsDetail/comments/NewsCommentCard"
import { useTranslation } from "react-i18next"

const PanelDashboardMiddlePart = ({profileCompletionPercentage}) => {

        const { t, i18n } = useTranslation()

    const [showModal, setShowModal] = useState(false)

    const myCoursesComments = useQuery({
        queryFn: getMyCourseComments,
        queryKey: ["coursesList"]
    })

    useEffect(() => {
        console.log(myCoursesComments?.data)
    }, [myCoursesComments])


    const myNewsComments = useQuery({
        queryFn: getMyNewsComments,
        queryKey: ["newsList"]
    })

    useEffect(() => {
        console.log(myNewsComments?.data)
    }, [myNewsComments])

    return (
        <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6" dir={i18n.dir()}>

            <PanelDashboardCommentsModal 
                showModal={showModal}
                setShowModal={setShowModal}
                coursesComments={myCoursesComments}
                newsComments={myNewsComments}
            />
            
            {/* comment */}
            <div 
                className="
                    order-2 lg:order-1 w-full p-4
                    pb-3 lg:pb-0 bg-white dark:bg-gray-900 
                    shadow rounded-2xl overflow-hidden
                    relative lg:w-150 min-h-40 lg:h-76
                "
            >

                {/* top */}
                <div className="text-lg flex items-center justify-between w-19/20 mx-auto mt-2">
                    {t("panelCommentsMiddle.top.text1")}
                    <div 
                        onClick={() => setShowModal(true)}
                        className="
                            text-[15px] text-(--color-primary)
                            cursor-pointer flex items-center
                        "
                    >
                        {t("panelCommentsMiddle.top.text2")}
                        <img src={arrowIcon} className="h-5" />
                    </div>
                </div>

                {/* content */}
                <div className="flex justify-between items-start gap-1 w-19/20 mx-auto p-4 pointer-events-none">

                    {/* right */}
                    <div className="w-1/2 h-fit pl-4 border-l border-gray-200 dark:border-gray-700">
                        <p className="text-sm text-(--color-body) mb-4">{t("panelCommentsMiddle.content.text1")}</p>
                        {myCoursesComments?.isPending ? 
                            <SmallLoading size={32} /> :
                            <div className="flex flex-col gap-4">
                                {myCoursesComments?.data?.myCommentsDtos?.map((comment , index) => (
                                    <div key={comment.id} className={index >= 2 ? "hidden lg:block" : ""}>
                                        <CommentCard {...comment} comment={comment} type="course" isDashboard={true}/>
                                    </div>
                                ))}
                            </div>
                        }
                    </div>

                    {/* left */}
                    <div className="w-1/2 h-fit pr-4">
                        <p className="text-sm text-(--color-body) mb-4">{t("panelCommentsMiddle.content.text2")}</p>
                        {myNewsComments?.isPending ? 
                            <SmallLoading size={32} /> :
                            <div className="flex flex-col gap-4">
                                {myNewsComments?.data?.myNewsCommetDtos?.map((comment , index) => (
                                    <div key={comment.id} className={index >= 2 ? "hidden lg:block" : ""}>
                                        <NewsCommentCard {...comment} comment={comment} type="news" isDashboard={true}/>
                                    </div>
                                ))}
                            </div>
                        }
                    </div>
                </div>

                <div className="hidden lg:block pointer-events-none absolute bottom-0 inset-x-0 h-14 bg-linear-to-t from-white dark:from-gray-900 to-transparent" />
            </div>

            {/* date */}
            <div className="order-1 lg:order-2 w-full lg:w-75 h-76 shadow rounded-2xl overflow-hidden">
                <Calendar 
                    className="my-calender"
                    calendar={persian}
                    locale={persian_fa}
                    value={new Date()}
                    readOnly
                    digits={["0","1","2","3","4","5","6","7","8","9",]}
                    highlightToday
                />
            </div>

            {/* process */}
            <PanelDashboardProgress progress={profileCompletionPercentage}/>
        </div>
    )
}

export {PanelDashboardMiddlePart}