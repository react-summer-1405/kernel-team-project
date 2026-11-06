import { Loading } from "../../../common/loading/Loading"
import comment from "../../../../assets/icons/newsDetail/comment.svg"
import commentMore from "../../../../assets/icons/newsDetail/comment-more 1.svg"
import { CommentCard } from "./CommentCard"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getCoursesComments } from "../../../../services/api/get-data/CoursesDetail"
import toast from "react-hot-toast"
import * as Yup from "yup"
import { Field, Formik , Form, ErrorMessage } from "formik"
import { addCourseComment } from "../../../../services/api/post-data/AddComment"

export const CoursesDetailComments = ({coursesData}) => {

    const profileInfo = useSelector((state) => state.profileInfo?.userInfo)

    const [showMore, setShowMore] = useState(false)

    const queryClient = useQueryClient()

    useEffect(() => {
        // console.log(coursesData?.courseId);
    },[coursesData])

    const courseComments = useQuery({
        queryFn: () => getCoursesComments(coursesData?.courseId),
        queryKey: ["coursesList" , coursesData?.courseId],
    })

    useEffect(() => {
        if (courseComments.isError) return toast.error("خطایی رخ داده است" + courseComments.error.message)
        // console.log(courseComments.data , courseComments.isPending , courseComments.isError )
    }, [courseComments])

    const createCourseComment = useMutation({
    mutationFn: addCourseComment,
    onSuccess: (res) => {
        if (res?.success === false) {
            toast.error(res?.message || "ثبت نظر انجام نشد")
            return
        }
        toast.success(res?.message || "نظر شما در انتظار تایید است")
        queryClient.invalidateQueries({
            queryKey: ["coursesList", coursesData?.courseId],
        })
    },
    onError: (error) => {
        toast.error("مشکلی پیش آمده " + error.message)
    },
})

    useEffect(() => {
        if (createCourseComment.isPending) toast("در حال بارگذاری...")
    }, [createCourseComment])
    

    const validationSchema = Yup.object({
        title: Yup.string().required("وارد کردن عنوان اجباریه").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        describe: Yup.string().required("اگه نمیخوای نظر بدی وقت مارو نگیر").min(3,"خسته نشی").max(80 , "چخبره؟"),
    })

    const handleCommentSubmit = (values, resetForm) => {
    const formData = new FormData()

    formData.append("CourseId" , values?.CourseId)
    formData.append("Title" , values?.title)
    formData.append("Describe" , values?.describe)

    createCourseComment?.mutate(formData, {
        onSuccess: (res) => {
            if (res?.success !== false) resetForm()
        },
    })
}

    return (
        <section dir="rtl" className="flex flex-col w-165">
            <h2 className="text-3xl  py-3">نظرات</h2>

            <div className="border-4 border-gray-200 rounded-3xl p-3 flex flex-col gap-6 ">
                <button className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2">
                    <img src={comment} alt='' className='w-5 h-5'/>
                    نظر شما
                </button>

                {courseComments?.isPending ? <Loading hero={false} lines={4} /> :
                <div className={`w-fit ${showMore ? "h-fit" : "max-h-150"} overflow-y-hidden transition-all flex flex-col gap-6`}>
                    {courseComments?.data?.map((comment) => (
                        <div key={comment.id} className="relative flex flex-col gap-4">
                            <CommentCard 
                                {...comment} commentData={comment} newsId={coursesData?.courseId} userId={profileInfo?.id}/>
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

                <div className="w-full py-5 bg-gray-100 p-3 rounded-2xl shadow">
                    <Formik
                        initialValues={{
                            CourseId: coursesData?.courseId,
                            title: "",
                            describe: "",
                        }}
                        validationSchema={validationSchema}
                        onSubmit={(values, { resetForm }) => handleCommentSubmit(values, resetForm)}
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

export default CoursesDetailComments