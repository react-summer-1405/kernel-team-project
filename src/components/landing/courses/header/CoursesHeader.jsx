import arrowIcon from "../../../../assets/icons/courses/arrow-down-double-stroke-rounded 3.svg"

const CoursesHeader = () => {

    const toTheCourseList = () => {
        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    return (
        <div className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir="rtl">

            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <h1> دوره های متنوع! </h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-sm transition-all">
                ما به شما تنوعی از دوره‌های آموزشی تخصصی را ارائه می‌دهیم که به شما کمک می‌کند تا مهارت‌های برنامه‌نویسی و کدنویسی خود را به سطح بالاتری برسانید.
            </span>

            <div onClick={toTheCourseList} className="w-fit mx-auto my-2 text-sm text-center text-[#787878] md:block hidden">
                لیست دوره ها
                <img src={arrowIcon} className="mx-auto w-[25%] mt-1 cursor-pointer" />
            </div>
        </div>
    )
}

export {CoursesHeader}