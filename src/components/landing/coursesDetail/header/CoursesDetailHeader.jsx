import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg"
import viewIcon from "../../../../assets/icons/newsdetail/view-stroke-rounded (1) 1.svg"
import saveIcon from "../../../../assets/icons/newsdetail/bookmark-add-02-stroke-rounded 1.svg"
import likeIcon from "../../../../assets/icons/newsdetail/thumbs-up-stroke-rounded 2.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/thumbs-down-stroke-rounded 1.svg"
import { Fragment, useState } from "react"
import { CourseReserveModal } from "./modal/CourseReserveModal"



export const CoursesDetailHeader = ({coursesData}) => {

    const [showModal, setShowModal] = useState(false)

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

    // const {
    //     title,
        
    // } = newsData
    
    return (
        // <section className="flex flex-col-reverse lg:flex-row gap-10">
        //     {/* عکس خبر */}
        //     <img
        //         src={coursesData?.imageAddress}
        //         alt={coursesData?.title}
        //         className="w-full lg:w-260 h-64 lg:h-107 rounded-3xl object-cover bg-[#4FC3FF]"
        //     />

        //     {/* کارت اطلاعات */}
        //     <div dir="rtl" className="w-160 border-4 border-gray-200 rounded-3xl p-5  flex flex-col gap-4">
        //         <h1 className="text-3xl leading-10 ">
        //             {coursesData?.title ??" متن پیدا نشد"}
        //         </h1>

        //     <div className="flex gap-2 py-3">
        //         <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">{coursesData?.courseLevelName}</span>
        //         <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">{coursesData?.courseStatusName}</span>
        //     </div>

        //     <div className="flex flex-col gap-2 text-sm ">
        //         <div className="flex items-center gap-2 py-2">
        //             <img src={calenderIcon} alt=' ناریخ شروع' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
        //             <span>{handleDate(coursesData?.startTime)}</span>
        //         </div>

        //         <div className="flex items-center gap-2 py-2">
        //             <img src={calenderIcon} alt='ناریخ پایان' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
        //             <span>{handleDate(coursesData?.endTime)}</span>
        //         </div>

        //         <div className="flex items-center gap-2 py-2">
        //             <img src={viewIcon} alt='یازدید' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
        //             <span>{coursesData?.studentCount}</span>
        //         </div>
        //     </div>

        // <span className="text-xs text-[#787878] pt-8">منتشرکننده</span>

        // <div className="flex flex-nowrap items-center justify-between gap-2">
        //     <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        //         <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full bg-gray-300" />
        //         <span className="text-xs sm:text-sm truncate">{coursesData?.teacherName}</span>
        //     </div>

        //         <div className="flex shrink-0 gap-1.5 sm:gap-2">
        //             <button 
        //                 title="ذخیره" 
        //                 className={`
        //                     w-9 h-9 sm:w-10 sm:h-10 
        //                     rounded-full border border-gray-200 
        //                     flex items-center justify-center 
        //                     ${coursesData?.userFavorite ? "bg-[#1f4a69]" : "bg-[#a7a7a7]"}
        //                 `}
        //             >
        //                 <img src={saveIcon} alt="ذخیره" className="w-5 h-5 m-auto"/>
                        
        //             </button>

        //             <button title={`لایک: ${coursesData?.likeCount ?? 0}`}
        //             className={`
        //                     w-9 h-9 sm:w-10 sm:h-10 
        //                     rounded-full border border-gray-200 
        //                     flex items-center justify-center 
        //                     ${coursesData?.userIsLiked ? "bg-[#1f4a69]" : "bg-[#a7a7a7]"}
        //                 `}
                    
        //             >
        //                 <img src={likeIcon} alt="لایک" className="w-5 h-5 m-auto"/>
                        
        //             </button>
        //             <button title={`دیسلایک: ${coursesData?.dissLikeCount ?? 0}`}
        //             className={`
        //                     w-9 h-9 sm:w-10 sm:h-10 
        //                     rounded-full border border-gray-200 
        //                     flex items-center justify-center 
        //                     ${coursesData?.userIsDissLike ? "bg-[#1f4a69]" : "bg-[#a7a7a7]"}
        //                 `}>
        //                 <img src={dislikeIcon} alt="دیسلایک" className="w-5 h-5 m-auto"/>
        //             </button>
        //         </div>
        //     </div>
        // </div>
        // </section>
        <Fragment>

            {/* modal */}
            <CourseReserveModal showModal={showModal} setShowModal={setShowModal}/>

            <section className="flex flex-col-reverse lg:flex-row gap-10">
                {/* عکس خبر */}
                <img
                    src={coursesData?.imageAddress}
                    alt={coursesData?.title}
                    className="w-full lg:w-260 h-64 lg:h-107 rounded-3xl object-cover bg-[#4FC3FF]"
                />

                {/* کارت اطلاعات */}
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
                        <span>{handleDate(coursesData?.startTime)}</span>
                    </div>

                    <div className="flex items-center gap-2 py-2">
                        <img src={calenderIcon} alt='ناریخ پایان' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                        <span>{handleDate(coursesData?.endTime)}</span>
                    </div>

                    <div className="flex items-center gap-2 py-2">
                        <img src={viewIcon} alt='یازدید' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                        <span>{coursesData?.studentCount}</span>
                    </div>
                </div>

            <span className="text-xs text-[#787878] pt-8">منتشرکننده</span>

            <div className="flex flex-nowrap items-center justify-between gap-2">

                {/* reserve */}
                <div 
                    onClick={() => setShowModal(true)}
                    className="
                        px-16 py-2 rounded-4xl 
                        bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                        transition-colors shadow
                        text-white cursor-pointer
                    "
                >
                    رزرو دوره
                </div>

                    <div className="flex shrink-0 gap-1.5 sm:gap-2">

                        {/* save */}
                        <button 
                            title="ذخیره" 
                            className={`
                                w-9 h-9 sm:w-10 sm:h-10 
                                rounded-full border border-gray-200 
                                flex items-center justify-center 
                                ${coursesData?.userFavorite ? "bg-[#1f4a69]" : "bg-[#a7a7a7]"}
                            `}
                        >
                            <img src={saveIcon} alt="ذخیره" className="w-5 h-5 m-auto"/>
                            
                        </button>

                        {/* like */}
                        <button title={`لایک: ${coursesData?.likeCount ?? 0}`}
                        className={`
                                w-9 h-9 sm:w-10 sm:h-10 
                                rounded-full border border-gray-200 
                                flex items-center justify-center 
                                ${coursesData?.userIsLiked ? "bg-[#1f4a69]" : "bg-[#a7a7a7]"}
                            `}
                        
                        >
                            <img src={likeIcon} alt="لایک" className="w-5 h-5 m-auto"/>
                            
                        </button>

                        {/* dislike */}
                        <button title={`دیسلایک: ${coursesData?.dissLikeCount ?? 0}`}
                        className={`
                                w-9 h-9 sm:w-10 sm:h-10 
                                rounded-full border border-gray-200 
                                flex items-center justify-center 
                                ${coursesData?.userIsDissLike ? "bg-[#1f4a69]" : "bg-[#a7a7a7]"}
                            `}>
                            <img src={dislikeIcon} alt="دیسلایک" className="w-5 h-5 m-auto"/>
                        </button>
                    </div>
                </div>
            </div>
            </section>
        </Fragment>
        
    )
}

export default CoursesDetailHeader