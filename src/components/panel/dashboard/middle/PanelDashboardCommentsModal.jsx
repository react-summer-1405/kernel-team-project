import { SmallLoading } from "../../../common/loading/Loading"
import { useState } from "react"
import { useSelector } from "react-redux"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"
import toast from "react-hot-toast"
// import { PanelDashboardCommentCard } from "./PanelDashboardCommentCard"
import { addCourseReply, addNewsReply } from "../../../../services/api/post-data/AddComment"
import closeIcon from "../../../../assets/icons/panel/FavCourse-FavNews/cancel-01-stroke-rounded 1.svg"
import { CommentCard } from "../../../landing/coursesDetail/comments/CommentCard"
import { NewsCommentCard } from "../../../landing/newsDetail/comments/NewsCommentCard"

const PanelDashboardCommentsModal = (props) => {

    const {
        showModal , 
        setShowModal , 
        coursesComments , 
        newsComments
    } = props

    const queryClient = useQueryClient()

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    const [activeTab, setActiveTab] = useState("course")

    const [replyTo, setReplyTo] = useState(null)

    const validationSchema = Yup.object({
        title: Yup.string().required("وارد کردن عنوان اجباریه").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        describe: Yup.string().required("اگه نمیخوای نظر بدی وقت مارو نگیر").min(3,"خسته نشی").max(80 , "چخبره؟"),
    })

    const createReply = useMutation({
        mutationFn: (data) => activeTab === "course" ? addCourseReply(data) : addNewsReply(data),
        onSuccess: () => {
            toast.success("نظر شما در انتظار تایید است")
            setReplyTo(null)
            queryClient.invalidateQueries({
                queryKey:["dashboardReplies"]
            })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const handleSubmit = (values , { resetForm }) => {
        if (!replyTo) return toast.error("اول روی جواب دادن یه نظر بزن")

        if (activeTab === "course") {
            const formData = new FormData()

            formData.append("CommentId" , replyTo.id)
            formData.append("CourseId" , replyTo.courseId)
            formData.append("Title" , values.title)
            formData.append("Describe" , values.describe)

            createReply.mutate(formData)
        } else {
            createReply.mutate({
                newsId: replyTo.newsId,
                userIpAddress: "",
                title: values.title,
                describe: values.describe,
                userId: userInfo?.id,
                parentId: replyTo.id,
            })
        }

        resetForm()
    }

    const handleTab = (tab) => {
        setActiveTab(tab)
        setReplyTo(null)
    }

    const comments = activeTab === "course" ? 
        coursesComments?.data?.myCommentsDtos : 
        newsComments?.data?.myNewsCommetDtos

    const isPending = activeTab === "course" ? coursesComments?.isPending : newsComments?.isPending

    return (
        <div 
            className={`
                fixed inset-0 z-60 
                flex items-center justify-center p-3
                bg-black/50 transition-all duration-300
                ${showModal ? "opacity-100 visible" : "opacity-0 invisible"}
            `}
            onClick={() => setShowModal(false)}
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="
                    w-full h-full p-6 lg:px-12
                    bg-white dark:bg-gray-900 
                    shadow-[0_0_30px_#777] rounded-2xl
                    flex flex-col gap-4
                "
                dir="rtl"
            >

                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-6">
                        <h2 className="text-2xl">نظرات شما</h2>

                        <div className="flex items-center p-1 rounded-full text-xs">
                            <button 
                                onClick={() => handleTab("course")}
                                className={`
                                    py-1 px-4 rounded-full cursor-pointer transition-colors
                                    ${activeTab === "course" ? "bg-(--color-primary) text-white" : "text-(--color-body)"}
                                `}
                                type="button"
                            >
                                دوره ها
                            </button>

                            <button 
                                onClick={() => handleTab("news")}
                                className={`
                                    py-1 px-4 rounded-full cursor-pointer transition-colors
                                    ${activeTab === "news" ? "bg-(--color-primary) text-white" : "text-(--color-body)"}
                                `}
                                type="button"
                            >
                                اخبار و مقالات
                            </button>
                        </div>
                    </div>

                    <button 
                        onClick={() => setShowModal(false)}
                        className="
                            flex items-center gap-1 py-1 px-5 
                            rounded-4xl border border-(--color-danger) 
                            text-(--color-danger) text-[15px] cursor-pointer
                            hover:bg-(--color-danger) hover:text-white transition-colors
                        "
                        type="button"
                    >
                        بستن
                        <img src={closeIcon} className="h-4" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto flex flex-col gap-6 px-2">
                    {isPending ? 
                        <SmallLoading size={32} /> :
                        comments?.map((comment) => (
                            <div key={comment.id} className="flex flex-col gap-2 pb-4 border-b border-(--color-Footer)">
                                {activeTab == "course" ? <CommentCard {...comment} comment={comment} type={activeTab}  isDashboard={true}/> :
                                    <NewsCommentCard {...comment} comment={comment} type={activeTab} isDashboard={true}/>
                                }

                                <button 
                                    onClick={() => setReplyTo(comment)}
                                    className="
                                        w-fit mr-13 px-3 py-1 rounded-full 
                                        bg-[#D6E0FF] text-[#3772FF] text-xs cursor-pointer
                                    "
                                    type="button"
                                >
                                جواب دادن
                                </button>
                            </div>
                        ))
                    }
                </div>

                <Formik
                    initialValues={{
                        title: "",
                        describe: "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form className="flex items-center gap-3">

                        <div className="flex-1 flex flex-col px-4 py-1 rounded-3xl border border-(--color-Footer)">

                            {replyTo && (
                                <span className="text-xs text-(--color-primary) pt-1">
                                    در حال جواب دادن به: {replyTo.title}
                                </span>
                            )}

                            <Field 
                                name="title" 
                                placeholder="عنوان نظر خود را وارد کنید" 
                                className="h-8 text-[13px] border-b border-(--color-Footer) outline-none"
                            />
                            <ErrorMessage name="title" className="text-red-600 text-xs" component={"span"}/>

                            <Field 
                                name="describe" 
                                placeholder="متن نظر خود را وارد کنید"
                                className="h-8 text-[13px] outline-none"
                            />
                            <ErrorMessage name="describe" className="text-red-600 text-xs" component={"span"}/>
                        </div>

                        <button 
                            type="submit" 
                            className="
                                w-12 h-12 rounded-full shrink-0
                                bg-(--color-primary) hover:bg-(--color-PartCard) 
                                text-white text-xl cursor-pointer transition-colors
                            "
                        > 
                            ➤
                        </button>
                    </Form>
                </Formik>
            </div>
        </div>
    )
}

export {PanelDashboardCommentsModal}