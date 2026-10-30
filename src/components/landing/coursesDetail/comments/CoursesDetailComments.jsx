import comment from "../../../../assets/icons/newsDetail/comment.svg"
import commentMore from "../../../../assets/icons/newsDetail/comment-more 1.svg"
// import avatar1 from "../../../../assets/icons/newsDetail/face-one.svg"
// import avatar2 from "../../../../assets/icons/newsDetail/face-tow.svg"
import { CommentCard } from "./CommentCard"
import { useEffect } from "react"

// const comments = [
//     {
//         id: 1,
//         avatar: avatar1,
//         name: "میثم علی",
//         date: "۲۷ اردیبهشت ۱۴۰۳",
//         title: "دوره خوبی بود استاداش خوب بودن",
//         text: "خوب بود دیگه نظری ندارم ولم کنین :|",
//         likes: 20,
//         dislikes: 2,
//         reply: {
//             name: "پارسا آقایی",
//             avatar: avatar2,
//             date: "۲۷ اردیبهشت ۱۴۰۳",
//             title: "داش مگه زورت کردن نظر بدی",
//             text: "بیا مارو بزن میخوای :|",
//             likes: 20,
//             dislikes: 2,
//         },
//     },
//     {
//         id: 2,
//         avatar: avatar1,
//         name: "میثم علی",
//         date: "۲۷ اردیبهشت ۱۴۰۳",
//         title: "دوره خوبی بود استاداش خوب بودن",
//         text: "خوب بود دیگه نظری ندارم ولم کنین :|",
//         likes: 20,
//         dislikes: 2,
//     },
// ]

export const CoursesDetailComments = ({coursesData}) => {

    useEffect(() => {
        console.log(coursesData);
    },[coursesData])
    return (
        <section dir="rtl" className="flex flex-col w-165">
            <h2 className="text-3xl  py-3">نظرات</h2>

            <div className="border-4 border-gray-200 rounded-3xl p-3 flex flex-col gap-6 ">
                <button className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2">
                    <img src={comment} alt='' className='w-5 h-5'/>
                    نظر شما
                </button>

                {Array.isArray(coursesData) && coursesData.map((comment) => (
                    <div key={comment.id} className="relative flex flex-col gap-4">
                        <CommentCard {...comment} />
                        {comment.reply && (
                        <>
                        <div className="absolute right-5 top-10 w-10 h-[calc(100%-9.5rem)] border-r-2 border-b-2 border-gray-300 rounded-br-2xl" />
                        <CommentCard {...comment.reply} isReply />
                        </>
                        
                        )}
                    </div>
                ))}
                

                <button className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2">
                    <img src={commentMore} alt='' className='w-5 h-5'/>
                    نمایش بیشتر
                </button>
            </div>
        </section>
    )
}

export default CoursesDetailComments