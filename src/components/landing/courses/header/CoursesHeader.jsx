import arrowIcon from "../../../../assets/icons/courses/arrow-down-double-stroke-rounded 3.svg"
import star1Icon from "../../../../assets/icons/news/Star 1.svg"
import star2Icon from "../../../../assets/icons/news/Star 2.svg"
import glassyIcon from "../../../../assets/icons/courses/3d-glassy-twisted-line-2 1.svg"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const CoursesHeader = () => {

    const headerRef = useRef(null)

    useGSAP(() => {
        gsap.utils.toArray(".floating-icon").forEach((icon) => {
            gsap.to(icon, {
                x: gsap.utils.random(-30, 30),
                y: gsap.utils.random(-30, 30),
                rotation: gsap.utils.random(-20, 20),
                duration: gsap.utils.random(2, 4),
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
            })
        })
    }, { scope: headerRef })


    const toTheCourseList = () => {
        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    return (
        <div ref={headerRef} className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir="rtl">

            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <img src={star2Icon} className="floating-icon absolute  w-8 h-6 button-90 left-120" />
                <h1> دوره های متنوع!</h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-2xl transition-all">
                <img src={glassyIcon} className="floating-icon absolute w-17 h-15 right-100 " />
                ما به شما تنوعی از دوره‌های آموزشی تخصصی را ارائه می‌دهیم که به شما کمک می‌کند تا مهارت‌های برنامه‌نویسی و کدنویسی خود را به سطح بالاتری برسانید.
            </span>

            <div onClick={toTheCourseList} className="w-fit mx-auto my-2 text-sm text-center text-[#787878] md:block hidden  mb">
                لیست اخبار و مقالات
                <img src={star1Icon} className="floating-icon absolute  w-5 h-4 left-130 " />
            
            </div>
                <>
                    <img src={arrowIcon} className=" w-5 h-4 m-auto" />
                </>
        </div>
    )
}

export {CoursesHeader}