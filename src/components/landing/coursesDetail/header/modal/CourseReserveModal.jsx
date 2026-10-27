import { Link, useNavigate } from "react-router-dom"
import userIcon from "../../../../../assets/icons/courseDetail/user-story-stroke-rounded 1.svg"
import profileIcon from "../../../../../assets/icons/courseDetail/profile-stroke-rounded 1.svg"
import checkIcon from "../../../../../assets/icons/courseDetail/checkmark-circle-03-stroke-rounded 1.svg"

const CourseReserveModal = ({showModal , setShowModal}) => {

    const navigate = useNavigate()

    return (
        <div 
            className={`
                fixed left-1/2 
                -translate-x-1/2 translate-y-1/2
                ${showModal ? "bottom-1/2" : "-bottom-1/2"}
                w-100 h-90 transition-all duration-500
                bg-white shadow-[0_0_30px_#777] p-4 
                flex flex-col items-center justify-between 
                z-50 rounded-2xl text-center
            `}
            dir="rtl"
        >
            
            {/* message */}
            <div className="py-2 px-4 w-full bg-(--color-done2) rounded-4xl text-nowrap text-white text-[15px] flex items-center gap-1">
                دوره با موفقیت به لیست رزرو های شما اضافه شد
                <img src={checkIcon} className="h-5" />
            </div>

            {/* icon */}
            <div className="w-full h-fit flex items-start justify-center gap-3">

                <div className="mt-7 flex items-center">
                    <span className="w-22 border-b-2 border-dashed"></span>
                    {">"}
                </div>
                
                <div className="flex flex-col items-center gap-2">
                    <div className="w-18 h-18 rounded-full bg-(--color-primary) shadow flex items-center justify-center">
                        <img src={userIcon} className="w-[50%]" />
                    </div>
                    رزرو من
                </div>

                <div className="mt-7 flex items-center">
                    <span className="w-22 border-b-2 border-dashed"></span>
                    {">"}
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="w-18 h-18 rounded-full border-2 border-(--color-Footer) shadow flex items-center justify-center">
                        <img src={profileIcon} className="w-[50%]" />
                    </div>
                    دوره من
                </div>
            </div>

            {/* note */}
            <p className="text-(--color-body)">
                بعد از تایید ادمین مربوط دوره شما به
                <Link to={"/panel/myCourses"} className="mx-1 text-nowrap text-(--color-heading) underline">
                    دوره من 
                </Link>
                اضافه خواهد شد
            </p>

            {/* buttons */}
            <div className="flex items-center justify-between w-full">

                <button 
                    onClick={() => {
                        setShowModal(false)
                        navigate("/panel/myReserve")
                    }}
                    className="
                        py-2 px-10 rounded-4xl 
                        bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                        text-white cursor-pointer 
                        transition-colors shadow
                    " 
                    type="button"
                >
                    لیست رزرو های من
                </button>

                <button 
                    onClick={() => setShowModal(false)}
                    className="
                        py-2 px-9 rounded-4xl 
                        bg-white hover:bg-(--color-body3) 
                        cursor-pointer border border-(--color-Footer)
                        transition-colors shadow
                    " type="button"
                >
                    باشه
                </button>
            </div>
        </div>
    )
}

export {CourseReserveModal}