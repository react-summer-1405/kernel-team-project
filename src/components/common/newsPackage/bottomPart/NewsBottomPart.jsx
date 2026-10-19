import masterIcon from "../../../../assets/icons/news/quill-write-02-stroke-rounded 1.svg"
import calendarIcon from "../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import studentsIcon from "../../../../assets/icons/news/view-stroke-rounded (1) 1.svg"
import { NewsNameAndRate } from "./nameAndRate/NewsNameAndRate"
import { NewsPriceAndLike } from "./priceAndLike/NewsPriceAndLike"

const NewsBottomPart = ({bottomProps , coursesStyleType}) => {

    const {
        id , 
        title,
        addUserFullName , 
        time , 
        currentView , 
        like , 
        userIsLiked,
        dislike , 
        currentUserDissLike,
        rate , 
        description
    } = bottomProps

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
        <div 
            className={`
                w-[90%] mx-auto 
                ${coursesStyleType ? "py-2 gap-3" : "gap-2"} 
                flex flex-col items-start  
                text-[15px] text-(--color-heading)
            `}
        >
            
            {/* name and rate */}
            <NewsNameAndRate name={title} rate={rate}/>

            {/* description */}
            <span className="w-full h-10.5 text-sm text-(--color-body) dark:text-(--bg-NightMode) line-clamp-2">
                {description}
            </span>

            {/* master */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={masterIcon} className="h-full" />
                {addUserFullName}
            </div>


            {/* students count */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={studentsIcon} className="h-full" />
                {currentView} دانشجو
            </div>


            {/* calender */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={calendarIcon} className="h-full" />
                {handleDate(time)}
                <span className="text-(--color-body) dark:text-(--bg-NightMode)">(شروع)</span>
            </div>

            

            {/* price and like */}
            <NewsPriceAndLike 
                id={id} 
                like={like} 
                dislike={dislike} 
                userIsLiked={userIsLiked} 
                currentUserDissLike={currentUserDissLike}
                coursesStyleType={coursesStyleType}
            />
        </div>
    )
}

export {NewsBottomPart}