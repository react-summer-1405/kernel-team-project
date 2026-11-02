import { useEffect, useState } from "react"
import replyIcon from "../../../../assets/icons/newsDetail/reply.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { ErrorMessage, Field, Form, Formik } from "formik"
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getCourseReplies } from "../../../../services/api/get-data/CoursesDetail"
import toast from "react-hot-toast"
import { Fragment } from "react"
import { RepliesCard } from "../../newsDetail/comments/RepliesCard"
import * as Yup from "yup"
import { addCourseReply } from "../../../../services/api/post-data/AddComment"
import { addCourseCommentDislike, addCourseCommentLike } from "../../../../services/api/post-data/CourseLikeDislike"
import { deleteCourseCommentLike } from "../../../../services/api/delete-data/DeleteCourseLike"

const handleDate = (date) => {
    return new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Tehran",
    }).format(new Date(date))
}

const CommentCard = (props) => {

    const {
        id , 
        courseId,
        author , 
        pictureAddress, 
        insertDate, 
        title, 
        describe,
        isReply , 
        currentUserIsDissLike , 
        disslikeCount , 
        currentUserIsLike , 
        likeCount
    } = props;

    const [showReply, setShowReply] = useState(false)

    const queryClient = useQueryClient()

    const commentReplies = useQuery({
        queryFn: () => getCourseReplies(courseId , id),
        queryKey: ["coursesList" , courseId , id]
    })

    useEffect(() => {
        if (commentReplies.isError) return toast.error("خطایی رخ داده است" + commentReplies.error.message)
        console.log(commentReplies.data , commentReplies.isPending , commentReplies.isError )
    }, [commentReplies])

    
    // add reply
    const createCourseReply = useMutation({
        mutationFn: addCourseReply,
        onSuccess: () => {
            toast.success("نظر شما در انتظار تایید است"),
            queryClient.invalidateQueries({
                queryKey:["coursesList"]
            })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (createCourseReply.isPending) toast("در حال بارگذاری...")
    }, [createCourseReply])
    

    const validationSchema = Yup.object({
        title: Yup.string().required("وارد کردن عنوان اجباریه").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        describe: Yup.string().required("اگه نمیخوای نظر بدی وقت مارو نگیر").min(3,"خسته نشی").max(80 , "چخبره؟"),
    })

    const handleReplySubmit = (values) => {
        const formData = new FormData()

        formData.append("CommentId" , id)
        formData.append("CourseId" , courseId)
        formData.append("Title" , values?.title)
        formData.append("Describe" , values?.describe)

        createCourseReply?.mutate(formData)
    }


    // like
    const commentLike = useMutation({
        mutationFn: (params) => addCourseCommentLike(params),
        onSuccess: () => {
            toast.success("نظر شما ثبت شد"),
            queryClient.invalidateQueries({
                queryKey:["coursesList"]
            })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    }) 

    const deleteCommentLike = useMutation({
        mutationFn: (params) => deleteCourseCommentLike(params),
        onSuccess: () => {
            toast.success("نظر شما حذف شد")
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (commentLike.isPending) toast("در حال بار گذاری")
    }, [commentLike])

    const handleLike = () => {
        if (currentUserIsLike) {
            deleteCommentLike.mutate(id)
            console.log("first")
        } else {
            commentLike.mutate(id)
        }
    }

    const commentDislike = useMutation({
        mutationFn: (params) => addCourseCommentDislike(params),
        onSuccess: () => {
            toast.success("نظر شما ثبت شد"),
            queryClient.invalidateQueries({
                queryKey:["coursesList"]
            })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (commentDislike.isPending) toast("در حال بار گذاری")
    }, [commentDislike])

    const handleDislike = () => {
        if (currentUserIsDissLike) {
            // deleteCommentLike.mutate(id)
            console.log("first")
        } else {
            commentDislike.mutate(id)
        }
    }

    return (
        <Fragment>
            <div className={`flex flex-col gap-2 ${isReply ? "pr-15" : ""}`}>
                {/* آواتار + اسم + تاریخ */}
                <img src={!pictureAddress ? userIcon : pictureAddress} className="w-10 h-10 rounded-full bg-gray-300" />
                    <div className="flex flex-col">
                        <span className="text-sm">{author}</span>
                        <span className="text-xs text-[#787878]">{handleDate(insertDate)}</span>
                    </div>

                {/* عنوان و متن */}
                <h3 className="font-bold pr-18">{title}</h3>
                <p className="text-sm pr-18">{describe}</p>

                {/* دکمه‌ها */}
                <div className={`flex ${showReply && "flex-col"} items-center gap-4 pr-18 text-xs`}>
                    <button 
                        onClick={() => setShowReply(!showReply)}
                        className="flex items-center gap-1 bg-[#D6E0FF] text-[#3772FF] px-3 py-1 rounded-full cursor-pointer"
                    >
                        <img src={replyIcon} alt="" className="w-4 h-4 bg-[#a7a7a7] rounded-2xl" />
                        {showReply ? "بستن" : "جواب دادن"}
                    </button>

                    {/* add comment */}
                    <div className={`w-full ${showReply ? "block h-fit" : "hidden h-0"} py-5 bg-gray-100 p-3 rounded-2xl shadow transition-all`}>
                        <Formik
                            initialValues={{
                                title: "",
                                describe: "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={(values) => handleReplySubmit(values)}
                        >
                            <Form className="flex flex-col gap-2">

                                {/* title */}
                                <Field 
                                    name="title" 
                                    placeholder="عنوان نظر را وارد کنید" 
                                    className="w-1/2 h-8 text-[12px] bg-(--color-body3) p-2 rounded-2xl"
                                />
                                <ErrorMessage name="title" className='text-red-600' component={"span"}/>

                                {/* describe */}
                                <Field 
                                    name="describe" 
                                    placeholder=" نظر خود را بنویسید"
                                    className="w-full h-30 text-[12px] bg-(--color-body3) p-2 rounded-2xl resize-none"
                                    as="textarea"
                                />
                                <ErrorMessage name="describe" className='text-red-600' component={"span"}/>

                                <button 
                                    type="submit" 
                                    className="
                                        py-2 px-4 w-fit rounded-2xl 
                                        bg-(--color-primary) hover:bg-(--color-PartCard) 
                                        text-white text-[14px] cursor-pointer
                                    "
                                > 
                                    ثبت نظر 
                                </button>
                            </Form>
                        </Formik>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* like */}
                        <span className='flex items-center gap-1'>
                            <img 
                                onClick={handleLike}
                                src={currentUserIsLike ? likeIconActive : likeIcon}
                                alt='لایک' 
                                className='w-5 h-5 cursor-pointer rounded-2xl'
                            />
                            {likeCount}
                        </span>

                        {/* dislike */}
                        <span className='flex items-center gap-1'>
                            <img 
                                onClick={handleDislike}
                                src={currentUserIsDissLike ? dislikeIconActive : dislikeIcon} 
                                alt='دیسلایک' 
                                className='w-5 h-5 rounded-2xl cursor-pointer'
                            />
                            {disslikeCount}
                        </span>
                    </div>
                </div>
            </div>

            {/* replies */}
            {commentReplies?.data && 
                commentReplies.isPending ? 
                <div className="w-10 h-10 rounded-full border-b animate-spin"></div> : (
                <>
                <div className="absolute right-5 top-10 w-10 h-[calc(100%-9.5rem)] border-r-2 border-b-2 border-gray-300 rounded-br-2xl" />
                {commentReplies?.data && commentReplies?.data.map((replies) => (
                    <RepliesCard {...replies} isReply />
                ))}
                </>
            )}
        </Fragment>
        
    )
}

export  {CommentCard}