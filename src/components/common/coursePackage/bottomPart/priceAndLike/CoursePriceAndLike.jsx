import likeIcon from "../../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"

const CoursePriceAndLike = ({price , like , dislike , userIsLiked , currentUserDissLike , coursesStyleType}) => {
    return (
        <div className="w-full flex items-center gap-1 justify-between text-lg" dir={coursesStyleType ? "ltr" : "rtl"}>
            {/* right */}
            <div title={`${price} تومان`} className="max-w-[55%] flex items-end text-2xl font-bold truncate" dir="ltr">
                <div className="text-lg font-medium text-(--color-primary)"> تومان </div>
                {price}
            </div>

            {/* left */}
            <div className="w-[40%] flex items-center justify-between" dir="ltr">
                {/* dislike */}
                <div title={like} className="w-fit max-w-1/2 flex items-center gap-1 truncate">
                    <span className="truncate max-w-[70%]"> {dislike} </span>
                    <img src={currentUserDissLike ? dislikeIconActive : dislikeIcon} className="h-6" />
                </div>

                {/* like */}
                <div title={dislike} className="w-fit max-w-1/2 flex items-center gap-1">
                    <span className="truncate max-w-[70%]"> {like} </span>
                    <img src={userIsLiked ? likeIconActive : likeIcon} className="h-6" />
                </div>
            </div>
        </div>
    )
}

export {CoursePriceAndLike}