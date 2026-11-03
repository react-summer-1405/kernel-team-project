import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import likeIcon from "../../../../assets/icons/newsDetail/like-svgrepo-com(3).svg"
import dislikeIcon from "../../../../assets/icons/newsDetail/dislike-svgrepo-com(1).svg"
import { useQuery } from "@tanstack/react-query"
import { getCourseReplies } from "../../../../services/api/get-data/CoursesDetail"
import { getNewsReplies } from "../../../../services/api/get-data/GetNews"

const handleDate = (date) => {
    if (!date) return ""
    return new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
        calendar: "persian",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Tehran",
    }).format(new Date(date))
}

const PanelDashboardCommentCard = ({ comment, type }) => {

    const { id, courseId, title, describe, likeCount, pictureAddress } = comment

    const date = comment.insertDate ?? comment.inserDate
    const dislikeCount = comment.disslikeCount ?? comment.dissLikeCount

    const replies = useQuery({
        queryFn: () => type === "course" ? getCourseReplies(courseId, id) : getNewsReplies({ Id: id }),
        queryKey: ["dashboardReplies", type, id],
    })

    const reply = replies.data?.[0]

    return (
        <div className="flex flex-col">

            <div className="flex gap-3">

                <div className="w-10 shrink-0 flex flex-col">
                    <img 
                        src={pictureAddress || userIcon} 
                        className="w-10 h-10 rounded-full bg-gray-300 object-cover" 
                    />
                    {reply && <div className="w-1/2 flex-1 self-end border-r-2 border-gray-300" />}
                </div>

                <div className="min-w-0 flex-1 flex flex-col gap-1 pb-3">
                    <div className="flex flex-col">
                        <span className="text-sm">شما</span>
                        <span className="text-xs ">{handleDate(date)}</span>
                    </div>

                    <h3 className="font-bold text-sm truncate">{title}</h3>
                    <p className="text-sm truncate">{describe}</p>

                    {likeCount !== undefined && (
                        <div className="flex items-center gap-4 text-xs">
                            <span className="flex items-center gap-1">
                                <img src={likeIcon} alt="لایک" className="w-5 h-5" />
                                {likeCount}
                            </span>
                            <span className="flex items-center gap-1">
                                <img src={dislikeIcon} alt="دیسلایک" className="w-5 h-5" />
                                {dislikeCount}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {reply && (
                <div className="flex gap-3">

                    <div className="w-10 shrink-0 relative">
                        <div className="absolute right-1/2 top-0 h-5 w-[calc(50%+0.75rem)] border-r-2 border-b-2 border-gray-300 rounded-br-2xl" />
                    </div>

                    <div className="min-w-0 flex-1 flex gap-3">
                        <img 
                            src={reply.pictureAddress || userIcon} 
                            className="w-10 h-10 rounded-full bg-gray-300 object-cover shrink-0" 
                        />
                        <div className="min-w-0 flex flex-col gap-1">
                            <div className="flex flex-col">
                                <span className="text-sm">{reply.author ?? "نام کاربری نامشخص"}</span>
                                <span className="text-xs">{handleDate(reply.insertDate ?? reply.inserDate)}</span>
                            </div>
                            <p className="text-sm truncate">{reply.describe}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export {PanelDashboardCommentCard}