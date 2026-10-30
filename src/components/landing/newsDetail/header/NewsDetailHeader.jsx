import { useParams } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { addFavoriteNews } from "../../../../services/api/post-data/AddFavoriteNews"
import defaultImage from "../../../../assets/pictures/home/react-js-1.webp"
import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg"
import viewIcon from "../../../../assets/icons/newsdetail/view-stroke-rounded (1) 1.svg"
import saveIcon from "../../../../assets/icons/newsdetail/bookmark-add-02-stroke-rounded 1.svg"
import likeIcon from "../../../../assets/icons/newsdetail/thumbs-up-stroke-rounded 2.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/thumbs-down-stroke-rounded 1.svg"

const toastStyle = {
    direction: "rtl",
    borderRadius: "16px",
    background: "#1f4a69",
    color: "#fff",
    padding: "12px 20px",
    fontSize: "15px",
}

export const NewsDetailHeader = ({newsData}) => {

    const { id } = useParams()
    const queryClient = useQueryClient()

    const favoriteMutation = useMutation({
        mutationFn: addFavoriteNews,
        onSuccess: (res) => {
            if (!res.success) {
                toast.error(res.message)
                return
            }
            toast("به علاقه‌مندی‌ها اضافه شد", { icon: "❤️", style: toastStyle })
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
            queryClient.invalidateQueries({ queryKey: ["favNews"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const handleDate = (date) => {
        return new Intl.DateTimeFormat("fa-IR" , {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    return (
        <section className="flex flex-col-reverse lg:flex-row gap-10">
            <div className="w-full lg:w-260 h-64 lg:h-107 rounded-3xl bg-[#4FC3FF] overflow-hidden">
                <img
                    src={newsData?.currentImageAddress || defaultImage}
                    alt={newsData?.title}
                    onError={(e) => {
                        e.target.onerror = null
                        e.target.src = defaultImage
                    }}
                    className="w-full h-full object-cover"
                />
            </div>

            <div dir="rtl" className="w-full lg:w-160 border-4 border-gray-200 rounded-3xl p-5 flex flex-col gap-4">
                <h1 className="text-3xl leading-10 ">
                    {newsData?.title}
                </h1>

            <div className="flex gap-2 py-3">
                <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">{newsData?.keyword}</span>
                <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">{newsData?.newsCatregoryName}</span>
            </div>

            <div className="flex flex-col gap-2 text-sm ">
                <div className="flex items-center gap-2 py-2">
                    <img src={calenderIcon} alt='ناریخ' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                    <span>{handleDate(newsData?.insertDate)}</span>
                </div>
                <div className="flex items-center gap-2 py-2">
                    <img src={viewIcon} alt='یازدید' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                    <span>{newsData?.currentView}</span>
                </div>
            </div>

        <span className="text-xs text-[#787878] pt-8">منتشرکننده</span>

        <div className="flex flex-nowrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full bg-gray-300" />
                <span className="text-xs sm:text-sm truncate">{newsData?.addUserFullName}</span>
            </div>

                <div className="flex shrink-0 gap-1.5 sm:gap-2">

                    <button 
                        title={newsData?.inUsersFavoriteCount} 
                        onClick={() => favoriteMutation.mutate(id)}
                        disabled={favoriteMutation.isPending}
                        className="
                            w-9 h-9 sm:w-10 sm:h-10 
                            rounded-full border border-gray-200 
                            flex items-center justify-center 
                            bg-[#a7a7a7]
                        "
                    >
                        <img src={saveIcon} alt="ذخیره" className="w-5 h-5 m-auto"/>
                    </button>

                    <button title={`لایک: ${newsData?.currentLikeCount ?? 0}`} 
                        className="
                            w-9 h-9 sm:w-10 sm:h-10 
                            rounded-full border border-gray-200 
                            flex items-center justify-center 
                            bg-[#a7a7a7]
                        "
                    >
                        <img src={likeIcon} alt="لایک" className="w-5 h-5 m-auto"/>
                    </button>

                    <button title={`دیسلایک: ${newsData?.currentDissLikeCount ?? 0}`}
                        className="
                            w-9 h-9 sm:w-10 sm:h-10 
                            rounded-full border border-gray-200 
                            flex items-center justify-center 
                            bg-[#a7a7a7]
                        "
                    >
                        <img src={dislikeIcon} alt="دیسلایک" className="w-5 h-5 m-auto"/>
                    </button>
                </div>
            </div>
        </div>
        </section>
    )
}

export default NewsDetailHeader