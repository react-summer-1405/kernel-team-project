// import likeIcon from "../../../../assets/icons/newsDetail/thumbs-up-stroke-rounded 2.svg"
// import dislikeIcon from "../../../../assets/icons/newsDetail/thumbs-down-stroke-rounded 1.svg"
import replyIcon from "../../../../assets/icons/newsDetail/reply.svg"


const handleDate = (date) => {
    return new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Tehran",
    }).format(new Date(date))
}
const CommentCard = ({ userId, inserDate, title, describe,isReply }) => {
    return (
        <div className={`flex flex-col gap-2 ${isReply ? "pr-15" : ""}`}>
            {/* آواتار + اسم + تاریخ */}
            <div className="w-10 h-10 rounded-full bg-gray-300" />
                <div className="flex flex-col">
                    <span className="text-sm">کاربر {userId}</span>
                    <span className="text-xs text-[#787878]">{handleDate(inserDate)}</span>
                </div>

            {/* عنوان و متن */}
            <h3 className="font-bold pr-18">{title}</h3>
            <p className="text-sm pr-18">{describe}</p>

            {/* دکمه‌ها */}
            <div className="flex items-center gap-4 pr-18 text-xs ">
                <button className="flex items-center gap-1 bg-[#D6E0FF] text-[#3772FF] px-3 py-1 rounded-full">
                <img src={replyIcon} alt="" className="w-4 h-4 bg-[#a7a7a7] rounded-2xl" />
                    جواب دادن
                </button>
                {/* <span className='flex items-center gap-1'>
                <img src={likeIcon} alt='لایک' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                {likes}
                </span> */}
                {/* <span className='flex items-center gap-1'>
                <img src={dislikeIcon} alt='دیسلایک' className='w-5 h-5 bg-[#a7a7a7] rounded-2xl'/>
                {dislikes}
                </span> */}
            </div>
        </div>
    )
}

export  {CommentCard}