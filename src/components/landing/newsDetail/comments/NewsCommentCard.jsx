// import likeIcon from "../../../../assets/icons/newsDetail/thumbs-up-stroke-rounded 2.svg"
// import dislikeIcon from "../../../../assets/icons/newsDetail/thumbs-down-stroke-rounded 1.svg"
import replyIcon from "../../../../assets/icons/newsDetail/reply.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { Fragment, useEffect, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { RepliesCard } from "./RepliesCard"
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"
import { addCommentLikeNews } from "../../../../services/api/post-data/AddNewsLike"
import { deleteCommentLikeNews } from "../../../../services/api/delete-data/DeleteNewsLike"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"
import { addNewsReply } from "../../../../services/api/post-data/AddComment"
import { getNewsReplies } from "../../../../services/api/get-data/GetNews"

const handleDate = (date) => {
    return new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Tehran",
    }).format(new Date(date))
}

const NewsCommentCard = (props) => {

    const {
        id , 
        user,
        inserDate, 
        title, 
        describe,
        isReply , 
        likeCount , 
        dissLikeCount , 
        currentUserIsDissLike , 
        currentUserIsLike,
        currentUserLikeId,
        newsId,
        userId
    } = props

    const params = {
        Id: id
    }

    const [showReply, setShowReply] = useState(false)

    const queryClient = useQueryClient()

    const commentReplies = useQuery({
        queryFn: () => getNewsReplies(params),
        queryKey: ["coursesList" , params]
    })

    useEffect(() => {
        if (commentReplies.isError) return toast.error("خطایی رخ داده است" + commentReplies.error.message)
        console.log(commentReplies.data , commentReplies.isPending , commentReplies.isError )
    }, [commentReplies])


    // like & dislike
    const commentLike = useMutation({
        mutationFn: ({like , CommentId}) => addCommentLikeNews(like , CommentId),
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
        mutationFn: deleteCommentLikeNews,
        onSuccess: () => {
            toast.success("نظر شما حذف شد")
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (commentLike.isPending || deleteCommentLike.isPending) toast("در حال بار گذاری")
    }, [commentLike , deleteCommentLike])

    const handleLike = () => {
        if (currentUserIsLike) {
            deleteCommentLike.mutate(currentUserLikeId)
        } else {
            commentLike.mutate({like:true , CommentId:id})
        }
    }

    const handleDislike = () => {
        if (currentUserIsDissLike) {
            toast.warning("شما قبلا نظرتون رو ثبت کردید")
        } else {
            commentLike.mutate({like:false , CommentId:id})
        }
    }


    // add reply comment
    const createNewsReply = useMutation({
        mutationFn: addNewsReply,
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
        if (createNewsReply.isPending) toast("در حال بارگذاری...")
    }, [createNewsReply])

    const validationSchema = Yup.object({
        title: Yup.string().required("وارد کردن عنوان اجباریه").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        describe: Yup.string().required("اگه نمیخوای نظر بدی وقت مارو نگیر").min(3,"خسته نشی").max(80 , "چخبره؟"),
    })

    return (
        <Fragment>
            <div className={`flex flex-col gap-2 ${isReply ? "pr-15" : ""}`}>
                {/* آواتار + اسم + تاریخ */}
                <img 
                    src={user?.currentPictureAddress == null ? userIcon : user?.currentPictureAddress} 
                    className="w-10 h-10 rounded-full bg-gray-300" 
                />

                <div className="flex flex-col">
                    <span className="text-sm">{user?.fName} {user?.lName}</span>
                    <span className="text-xs text-[#787878]">{inserDate && handleDate(inserDate)}</span>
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
                                newsId: newsId,
                                userIpAddress: "",
                                title: "",
                                describe: "",
                                userId: userId,
                                parentId: id
                            }}
                            validationSchema={validationSchema}
                            onSubmit={(values) => createNewsReply?.mutate(values)}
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
                            {dissLikeCount}
                        </span>
                    </div>
                </div>
            </div>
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

export  {NewsCommentCard}