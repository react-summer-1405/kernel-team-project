import starIcon from "../../../../../assets/icons/courses/star.svg"

const CourseNameAndRate = ({name , rate}) => {
    return (
        <div title={name} className="w-full flex gap-1 text-2xl truncate">
            {name}
            {/* rate */}
            <div className="flex items-start text-sm">
                ({rate}
                <img src={starIcon} className="w-[80%] mr-0.5" />)
            </div>
        </div>
    )
}

export {CourseNameAndRate}