import { CourseBottomPart } from "./bottomPart/CourseBottomPart"
import { CourseUpperPart } from "./upperPart/CourseUpperPart"

const CoursePackage = ({courseDetail}) => {

    const {
        name ,
        picture , 
        category , 
        level , 
        rate , 
        master , 
        time , 
        status , 
        isLive , 
        students , 
        price , 
        like , 
        dislike , 
        description
    } = courseDetail

    const upperProps = {
        picture: picture , 
        category: category , 
        level: level , 
        isLive: isLive
    }

    const bottomProps = {
        name: name ,
        master: master , 
        time: time , 
        status: status ,
        students: students , 
        price: price , 
        like: like , 
        dislike: dislike , 
        rate:rate , 
        description: description
    }

    return (
        <div className="w-80 pb-2 flex flex-col items-center justify-center gap-3 bg-(--color-Footer) rounded-3xl overflow-hidden group">
            
            {/* upper part */}
            <CourseUpperPart upperProps={upperProps}/>

            {/* bottom part */}
            <CourseBottomPart bottomProps={bottomProps}/>
        </div>
    )
}

export {CoursePackage}