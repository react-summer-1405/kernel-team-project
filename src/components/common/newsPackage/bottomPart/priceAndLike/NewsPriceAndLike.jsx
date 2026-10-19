import likeIcon from "../../../../../assets/icons/courses/thumbs-up-stroke-rounded 1.svg"
import disLikeIcon from "../../../../../assets/icons/courses/thumbs-down-stroke-rounded 2.svg"
import { Link } from "react-router-dom"

const NewsPriceAndLike = ({id , like , dislike , userIsLiked , currentUserDissLike , coursesStyleType}) => {
    return (
        <div className="w-full flex items-center gap-1 justify-between text-lg" dir={coursesStyleType ? "ltr" : "rtl"}>
            {/* right */}
            <Link to={`/news/${id}`} className="max-w-[55%] flex items-end text-[15px] p-2 rounded-4xl text-white truncate bg-[#3772FF]" dir="ltr">
                <p> بیشتر بخوانید </p>
            </Link>

            {/* left */}
            <div className="w-[40%] flex items-center justify-between" dir="ltr">
                {/* dislike */}
                <div title={like} className="w-fit max-w-1/2 flex items-center gap-1 truncate">
                    <span className="truncate max-w-[70%]"> {like} </span>
                    <img src={!userIsLiked ? disLikeIcon : disLikeIcon} className="h-full" />
                </div>

                {/* like */}
                <div title={dislike} className="w-fit max-w-1/2 flex items-center gap-1">
                    <span className="truncate max-w-[70%]"> {dislike} </span>
                    <img src={!currentUserDissLike ? likeIcon : likeIcon} className="h-full" />
                </div>
            </div>
        </div>
    )
}

export {NewsPriceAndLike}