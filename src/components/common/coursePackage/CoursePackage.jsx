import { CourseBottomPart } from "./bottomPart/CourseBottomPart"
import { CourseUpperPart } from "./upperPart/CourseUpperPart"

const CoursePackage = ({courseDetail}) => {
    
    const {
        title ,
        imageAddress , 
        levelName , 
        courseLvlId ,
        technologyList , 
        courseRate , 
        teacherName , 
        startTime , 
        active , 
        currentRegistrants , 
        cost , 
        likeCount , 
        userIsLiked ,
        dissLikeCount , 
        currentUserDissLike ,
        miniDescribe
    } = courseDetail

    const upperProps = {
        picture: imageAddress , 
        category: technologyList , 
        level: levelName , 
        courseLvlId: courseLvlId,
        isLive: active
    }

    const bottomProps = {
        name: title ,
        master: teacherName , 
        time: startTime , 
        students: currentRegistrants , 
        price: cost , 
        like: likeCount , 
        userIsLiked: userIsLiked,
        dislike: dissLikeCount , 
        currentUserDissLike: currentUserDissLike,
        rate:courseRate?.avg , 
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