import replyIcon from "../../../../assets/icons/newsDetail/reply.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { ErrorMessage, Field, Form, Formik } from "formik"
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"
import { useState } from "react"
import * as Yup from "yup"

const MyCourseComments = (props) => {

    const {
        author , 
        pictureAddress, 
        insertDate, 
        title, 
        describe,
        isReply , 
        currentUserIsDissLike , 
        disslikeCount , 
        currentUserIsLike , 
        likeCount,
        isFullScreen
    } = props

    const handleDate = (date) => {
        return new Intl.DateTimeFormat("fa-IR", {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    const [showReply, setShowReply] = useState(false)

    const validationSchema = Yup.object({
        title: Yup.string().required("وارد کردن عنوان اجباریه").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        describe: Yup.string().required("اگه نمیخوای نظر بدی وقت مارو نگیر").min(3,"خسته نشی").max(80 , "چخبره؟"),
    })

    return (
        <div className={`flex flex-col gap-2 ${isReply ? "pr-15" : ""}`}>
            {/* آواتار + اسم + تاریخ */}
            <img src={!pictureAddress ? userIcon : pictureAddress} className="w-10 h-10 rounded-full bg-gray-300" />
                <div className="flex flex-col">
                    <span className="text-sm">{author}</span>
                    <span className="text-xs text-[#787878]">{insertDate && handleDate(insertDate)}</span>
                </div>

            {/* عنوان و متن */}
            <h3 className="font-bold pr-18">{title}</h3>
            <p className="text-sm pr-18">{describe}</p>

            {/* دکمه‌ها */}
            <div className={`flex ${showReply && "flex-col"} items-center gap-4 pr-18 text-xs`}>
                {isFullScreen && <button 
                    onClick={() => setShowReply(!showReply)}
                    className="flex items-center gap-1 bg-[#D6E0FF] text-[#3772FF] px-3 py-1 rounded-full cursor-pointer"
                >
                    <img src={replyIcon} alt="" className="w-4 h-4 bg-[#a7a7a7] rounded-2xl" />
                    {showReply ? "بستن" : "جواب دادن"}
                </button>}

                {/* add comment */}
                <div className={`w-full ${showReply ? "block h-fit" : "hidden h-0"} py-5 bg-gray-100 p-3 rounded-2xl shadow transition-all`}>
                    <Formik
                        initialValues={{
                            title: "",
                            describe: "",
                        }}
                        validationSchema={validationSchema}
                        onSubmit={(values) => console.log(values)}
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
                            // onClick={handleLike}
                            src={currentUserIsLike ? likeIconActive : likeIcon}
                            alt='لایک' 
                            className='w-5 h-5 cursor-pointer rounded-2xl'
                        />
                        {likeCount}
                    </span>

                    {/* dislike */}
                    <span className='flex items-center gap-1'>
                        <img 
                            // onClick={handleDislike}
                            src={currentUserIsDissLike ? dislikeIconActive : dislikeIcon} 
                            alt='دیسلایک' 
                            className='w-5 h-5 rounded-2xl cursor-pointer'
                        />
                        {disslikeCount}
                    </span>
                </div>
            </div>
        </div>
    )
}

export {MyCourseComments}