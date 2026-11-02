import likeIcon from "../../../../assets/icons/newsDetail/thumbs-up-stroke-rounded 2.svg"
import dislikeIcon from "../../../../assets/icons/newsDetail/thumbs-down-stroke-rounded 1.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"

const RepliesCard = (props) => {

    const {
        title , 
        describe , 
        inserDate , 
        insertDate,
        likeCount , 
        dissLikeCount=undefined ,
        disslikeCount=undefined,
        author=undefined,
        pictureAddress=undefined,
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

    return (
        <div className={`flex flex-col gap-2 pr-15`}>

            {/* آواتار + اسم + تاریخ */}
            <img 
                src={!pictureAddress ? userIcon : pictureAddress} 
                className="w-10 h-10 rounded-full bg-gray-300" 
            />

            <div className="flex flex-col">
                <span className="text-sm">{author ? author : "نام کاربری نامشخص"}</span>
                <span className="text-xs text-[#787878]">
                    {inserDate ? handleDate(inserDate) : insertDate && handleDate(insertDate)}
                </span>
            </div>

            {/* عنوان و متن */}
            <h3 className="font-bold pr-18">{title}</h3>
            <p className="text-sm pr-18">{describe}</p>

            {/* دکمه‌ها */}
            <div className="flex items-center gap-4 pr-18 text-xs ">

                {/* like */}
                <span className='flex items-center gap-1'>
                    <img src={likeIcon} alt='لایک' className='w-5 h-5 cursor-pointer rounded-2xl'/>
                    {likeCount}
                </span>

                {/* dislike */}
                <span className='flex items-center gap-1'>
                    <img src={dislikeIcon} alt='دیسلایک' className='w-5 h-5 cursor-pointer rounded-2xl'/>
                    {dissLikeCount ? dissLikeCount : disslikeCount}
                </span>
            </div>
        </div>
    )
}

export {RepliesCard}