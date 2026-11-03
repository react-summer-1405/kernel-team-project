import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { addCourseLike, addCourseDissLike } from "../../../../services/api/post-data/CourseLikeDislike"
import { addCourseReserve } from "../../../../services/api/post-data/AddCourseReserve"
import { addCourseFavorite } from "../../../../services/api/post-data/AddCourseFavorite"
import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg"
import viewIcon from "../../../../assets/icons/newsdetail/view-stroke-rounded (1) 1.svg"
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"
import saveIcon from "../../../../assets/icons/newsdetail/save-add-svgrepo-com.svg"
import saveIconActive from "../../../../assets/icons/newsdetail/save-add-svgrepo-comActive.svg"
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg"
import { Fragment, useEffect, useState } from "react"
import { CourseReserveModal } from "./modal/CourseReserveModal"
import { deleteCourseDisLike, deleteCourseFavorite, deleteCourseLike } from "../../../../services/api/delete-data/DeleteCourseLike"

const toastStyle = {
    direction: "rtl",
    borderRadius: "16px",
    background: "#1f4a69",
    color: "#fff",
    padding: "12px 20px",
    fontSize: "15px",
}

export const CoursesDetailHeader = ({coursesData}) => {

    const [showModal, setShowModal] = useState(false)

    const queryClient = useQueryClient()

    const reserveMutation = useMutation({
        mutationFn: addCourseReserve,
        onSuccess: () => {
            setShowModal(true)
            queryClient.invalidateQueries({ queryKey: ["courseReserve"] })
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const handleReserve = () => {
        reserveMutation.mutate({ courseId: coursesData?.courseId })
    }


    // like
    const addLikeMutation = useMutation({
        mutationFn: addCourseLike,
        onSuccess: () => {
            toast("دوره را پسندیدی", { icon: "👍", style: toastStyle })
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const deleteLikeMutation = useMutation({
        mutationFn: deleteCourseLike,
        onSuccess: () => {
            toast.success("لایک شما حذف شد")
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (addLikeMutation.isPending || deleteLikeMutation.isPending) toast("در حال بار گذاری")
    }, [addLikeMutation , deleteLikeMutation])

    const handleLike = () => {
        if (coursesData?.userIsLiked) {
            deleteLikeMutation.mutate(coursesData?.userLikedId)
        } else {
            addLikeMutation.mutate(coursesData?.courseId)
        }
    }


    // dislike
    const addDislikeMutation = useMutation({
        mutationFn: addCourseDissLike,
        onSuccess: () => {
            toast("نظرت ثبت شد", {
                icon: "👎",
                style: { ...toastStyle, background: "#8a3b3b" },
            })
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const deleteDisLikeMutation = useMutation({
        mutationFn: deleteCourseDisLike,
        onSuccess: () => {
            toast.success("لایک شما حذف شد")
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (addDislikeMutation.isPending || deleteDisLikeMutation.isPending) toast("در حال بار گذاری")
    }, [addDislikeMutation , deleteDisLikeMutation])

    const handleDisLike = () => {
        if (coursesData?.userIsDissLike) {
            deleteDisLikeMutation.mutate(coursesData?.userDissLikeId)
        } else {
            addDislikeMutation.mutate(coursesData?.courseId)
        }
    }


    // favorite
    const favoriteMutation = useMutation({
        mutationFn: addCourseFavorite,
        onSuccess: () => {
            toast("به علاقه‌مندی‌ها اضافه شد", { icon: "❤️", style: toastStyle })
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
            queryClient.invalidateQueries({ queryKey: ["favCourses"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const deleteFavoriteMutation = useMutation({
        mutationFn: deleteCourseFavorite,
        onSuccess: () => {
            toast.success("این دوره از لیست علاقه مندی های شما حذف شد")
            queryClient.invalidateQueries({ queryKey: ["coursesDetail"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (favoriteMutation.isPending || deleteFavoriteMutation.isPending) toast("در حال بار گذاری")
    }, [favoriteMutation , deleteFavoriteMutation])

    const handleFavorite = () => {
        if (coursesData?.userFavorite) {
            deleteFavoriteMutation.mutate(coursesData?.userFavoriteId)
        } else {
            favoriteMutation.mutate(coursesData?.courseId)
        }
    }


    const handleDate = (date) => {
        if (!date) return ""
        const parsed = new Date(date)
        if (isNaN(parsed.getTime())) return ""

        return new Intl.DateTimeFormat("fa-IR", {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(parsed)
    }

    return (
        <Fragment>

            <CourseReserveModal showModal={showModal} setShowModal={setShowModal}/>

            <section className="flex flex-col-reverse lg:flex-row gap-10">
                <div className="w-full lg:w-260 min-w-0 h-64 lg:h-107 rounded-3xl overflow-hidden bg-[#4FC3FF]">
                    <img
                        src={coursesData?.imageAddress || defaultCourseImage}
                        alt={coursesData?.title}
                        onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = defaultCourseImage
                        }}
                        className="w-full h-full object-cover block"
                    />
                </div>

                <div dir="rtl" className="w-160 border-4 border-gray-200 rounded-3xl p-5  flex flex-col gap-4">
                    <h1 className="text-3xl leading-10 ">
                        {coursesData?.title ??" متن پیدا نشد"}
                    </h1>

                    <div className="flex gap-2 py-3">
                        <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">{coursesData?.courseLevelName}</span>
                        <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">{coursesData?.courseStatusName}</span>
                    </div>

                    <div className="flex flex-col gap-2 text-sm ">
                        <div className="flex items-center gap-2 py-2">
                            <img src={calenderIcon} alt=' ناریخ شروع' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                            <span>{coursesData?.startTime && handleDate(coursesData?.startTime)}</span>
                        </div>

                        <div className="flex items-center gap-2 py-2">
                            <img src={calenderIcon} alt='ناریخ پایان' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                            <span>{coursesData?.endTime && handleDate(coursesData?.endTime)}</span>
                        </div>

                        <div className="flex items-center gap-2 py-2">
                            <img src={viewIcon} alt='یازدید' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                            <span>{coursesData?.studentCount}</span>
                        </div>
                    </div>

                    <span className="text-xs text-[#787878] pt-8">منتشرکننده</span>

                    <div className="flex flex-nowrap items-center justify-between gap-2">

                        <button
                            type="button"
                            onClick={handleReserve}
                            disabled={reserveMutation.isPending || coursesData?.isCourseReseve}
                            className="
                                px-16 py-2 rounded-4xl 
                                bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                                transition-colors shadow
                                text-white cursor-pointer
                                disabled:opacity-50 disabled:cursor-not-allowed
                            "
                        >
                            {coursesData?.isCourseReseve ? "رزرو شده" : "رزرو دوره"}
                        </button>

                        <div className="flex shrink-0 gap-1.5 sm:gap-2">

                            {/* favorite */}
                            <button 
                                title="ذخیره" 
                                onClick={handleFavorite}
                                disabled={favoriteMutation.isPending}
                                className={`
                                    w-9 h-9 sm:w-10 sm:h-10 
                                    rounded-full border-3 border-gray-200 
                                    flex items-center justify-center 
                                    dark:bg-(--color-body) cursor-pointer
                                `}
                            >
                                <img 
                                    src={coursesData?.userFavorite ? saveIconActive : saveIcon} 
                                    alt="ذخیره" 
                                    className="w-5 h-5"
                                />
                            </button>

                            {/* like */}
                            <button 
                                title={`لایک: ${coursesData?.likeCount ?? 0}`}
                                onClick={handleLike}
                                disabled={addLikeMutation.isPending}
                                className={`
                                    w-9 h-9 sm:w-10 sm:h-10 
                                    rounded-full border-3 border-gray-200 
                                    flex items-center justify-center 
                                    dark:bg-(--color-body) cursor-pointer
                                `}
                            >
                                <img 
                                    src={coursesData?.userIsLiked ? likeIconActive : likeIcon} 
                                    alt="لایک" 
                                    className="w-5 h-5"
                                />
                            </button>

                            {/* dislike */}
                            <button 
                                title={`دیسلایک: ${coursesData?.dissLikeCount ?? 0}`}
                                onClick={handleDisLike}
                                disabled={addDislikeMutation.isPending}
                                className={`
                                    w-9 h-9 sm:w-10 sm:h-10 
                                    rounded-full border-3 border-gray-200 
                                    flex items-center justify-center 
                                    dark:bg-(--color-body) cursor-pointer
                                `}
                            >
                                <img 
                                    src={coursesData?.userIsDissLike ? dislikeIconActive : dislikeIcon} 
                                    alt="دیسلایک"
                                    className="w-5 h-5"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </Fragment>
    )
}

export default CoursesDetailHeader