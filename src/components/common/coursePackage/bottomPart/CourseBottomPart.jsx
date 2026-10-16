import masterIcon from "../../../../assets/icons/courses/teacher-stroke-rounded 1.svg"
import calendarIcon from "../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import studentsIcon from "../../../../assets/icons/courses/students-stroke-rounded 1.svg"
import { CourseNameAndRate } from "./nameAndRate/CourseNameAndRate"
import { CoursePriceAndLike } from "./priceAndLike/CoursePriceAndLike"

const CourseBottomPart = ({bottomProps}) => {

    const {
        name ,
        master , 
        time , 
        status ,
        students , 
        price , 
        like , 
        dislike , 
        rate , 
        description
    } = bottomProps

    return (
        <div className="w-[90%] mx-auto flex flex-col items-start gap-2 text-[15px] text-(--color-heading)">
            
            {/* name and rate */}
            <CourseNameAndRate name={name} rate={rate}/>

            {/* description */}
            <span className="w-full text-sm text-(--color-body) line-clamp-2">
                {description}
            </span>

            {/* master */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={masterIcon} className="h-full" />
                {master}
            </div>

            {/* calender */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={calendarIcon} className="h-full" />
                {time}
                <span className="text-(--color-body)">({status})</span>
            </div>

            {/* students count */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={studentsIcon} className="h-full" />
                {students} دانشجو
            </div>

            {/* price and like */}
            <CoursePriceAndLike price={price} like={like} dislike={dislike}/>
        </div>
    )
}

export {CourseBottomPart}