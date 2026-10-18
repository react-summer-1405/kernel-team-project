import arrowIcon from "../../../../assets/icons/courses/arrow-down-double-stroke-rounded 3.svg"

const CoursesHeader = () => {

    const toTheCourseList = () => {
        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    return (
        <div className="w-fit mx-auto my-17 flex flex-col gap-5" dir="rtl">

            <div className="flex items-center gap-3 lg:text-5xl sm:text-2xl text-md mx-auto transition-all">
                <h1> دوره های متنوع! </h1>
            </div>

            <span className="w-130 m-auto text-[#787878] text-center lg:text-xl sm:text-sm text-[8px] transition-all">
                ما به شما تنوعی از دوره‌های آموزشی تخصصی را ارائه می‌دهیم که به شما کمک می‌کند تا مهارت‌های برنامه‌نویسی و کدنویسی خود را به سطح بالاتری برسانید.
            </span>

            <div onClick={toTheCourseList} className="w-fit mx-auto my-2 text-sm text-center text-[#787878]">
                لیست دوره ها
                <img src={arrowIcon} className="mx-auto w-[25%] mt-1 cursor-pointer" />
            </div>
        </div>
    )
}

export {CoursesHeader}