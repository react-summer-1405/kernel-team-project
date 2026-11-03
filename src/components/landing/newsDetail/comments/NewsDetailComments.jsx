import comment from "../../../../assets/icons/newsDetail/comment.svg"
import commentMore from "../../../../assets/icons/newsDetail/comment-more 1.svg"
// import avatar1 from "../../../../assets/icons/newsDetail/face-one.svg"
// import avatar2 from "../../../../assets/icons/newsDetail/face-tow.svg"
import { NewsCommentCard } from "./NewsCommentCard"
import { useEffect, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { Field, Formik , Form, ErrorMessage } from "formik"
import { useSelector } from "react-redux"
import { addNewsComment } from "../../../../services/api/post-data/AddComment"
import * as Yup from "yup"
import { getNewsComments } from "../../../../services/api/get-data/GetNews"

export const NewsDetailComments = ({newsData}) => {

    const profileInfo = useSelector((state) => state.profileInfo?.userInfo)

    const [showMore, setShowMore] = useState(false)

    const queryClient = useQueryClient()

    const params = {
        NewsId: newsData?.id
    }

    const newsComments = useQuery({
        queryFn: () => getNewsComments(params),
        queryKey: ["coursesList" , params],
    })

    useEffect(() => {
        if (newsComments.isError) return toast.error("خطایی رخ داده است" + newsComments.error.message)
        // console.log(newsComments.data , newsComments.isPending , newsComments.isError )
    }, [newsComments])

    const createNewsComment = useMutation({
        mutationFn: addNewsComment,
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
        if (createNewsComment.isPending) toast("در حال بارگذاری...")
    }, [createNewsComment])
    

    const validationSchema = Yup.object({
        title: Yup.string().required("وارد کردن عنوان اجباریه").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        describe: Yup.string().required("اگه نمیخوای نظر بدی وقت مارو نگیر").min(3,"خسته نشی").max(80 , "چخبره؟"),
    })

    return (
        <section dir="rtl" className="flex flex-col w-full lg:w-165">
            <h2 className="text-3xl  py-3">نظرات</h2>

            <div className="border-4 border-gray-200 rounded-3xl p-3 flex flex-col gap-6 transition-all">
                <button className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2">
                    <img src={comment} alt='' className='w-5 h-5'/>
                    نظر شما
                </button>

                {newsComments?.isPending ? <div className="w-18 h-18 rounded-full border-b-2 animate-spin mx-auto my-10"></div> :
                <div className={`w-fit ${showMore ? "h-fit" : "max-h-150"} overflow-y-hidden transition-all flex flex-col gap-6`}>
                    {newsComments?.data?.map((comment) => (
                        <div key={comment.id} className="relative flex flex-col gap-4">
                            <NewsCommentCard {...comment} commentData={comment} newsId={newsData?.id} userId={profileInfo?.id}/>
                        </div>
                    ))}
                </div>}

                <button 
                    onClick={() => setShowMore(!showMore)}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2"
                >
                    <img src={commentMore} alt='' className='w-5 h-5'/>
                    نمایش {showMore ? "کمتر" : "بیشتر"}
                </button>

                {/* add comment */}
                <div className="w-full py-5 bg-gray-100 p-3 rounded-2xl shadow">
                    <Formik
                        initialValues={{
                            newsId: newsData?.id,
                            userIpAddress: "",
                            title: "",
                            describe: "",
                            userId: profileInfo?.id
                        }}
                        validationSchema={validationSchema}
                        onSubmit={(values, { resetForm }) =>
                            createNewsComment.mutate(values, {
                                onSuccess: (res) => {
                                    if (res?.success !== false) resetForm()
                                },
                            })
                        }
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
            </div>
        </section>
    )
}

export default NewsDetailComments