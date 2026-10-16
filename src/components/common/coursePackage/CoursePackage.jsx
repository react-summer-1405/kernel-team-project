import { CourseBottomPart } from "./bottomPart/CourseBottomPart"
import { CourseUpperPart } from "./upperPart/CourseUpperPart"

const CoursePackage = ({courseDetail}) => {

    const {
        title ,
        imageAddress , 
        category , 
        level , 
        rate , 
        fullName , 
        startTime , 
        status , 
        active , 
        capacity , 
        cost , 
        like , 
        dislike , 
        miniDescribe
    } = courseDetail

    const upperProps = {
        picture: imageAddress , 
        category: category , 
        level: level , 
        isLive: active
    }

    const bottomProps = {
        name: title ,
        master: fullName , 
        time: startTime , 
        status: status ,
        students: capacity , 
        price: cost , 
        like: like , 
        dislike: dislike , 
        rate:rate , 
        description: miniDescribe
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