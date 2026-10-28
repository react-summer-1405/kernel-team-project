import { useState } from "react"
import arrowIcon from "../../../../assets/icons/panel/dashboard/arrow-left-01-stroke-rounded 1.svg"
import { PanelCoursesPackage } from "../../common/coursesPackage/PanelCoursesPackage"
import { PanelDashboardCoursesFilter } from "./filter/PanelDashboardCoursesFilter"

const PanelDashboardBottomPart = () => {

    const [isFullScreen, setIsFullScreen] = useState(false)

    const [courseList] = useState([
        {id:1,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:2,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:3,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:4,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:5,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:6,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:7,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:8,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
        {id:9,title:"ری‌اکت جی‌اس",teachers:"محسن اسفندیاری ، مهدی اصغری",date:"25 اردیبهشت 1403",cost:1800000,desc:"آموزش صفر تا صد کتابخانه پرطرفدار جی‌اس یعنی ری‌اکت همراه تسک های مفید برای یادگیری بهتر"},
    ])

    return (
        <div 
            className={`
                ${isFullScreen ? "absolute max-lg:z-60 min-h-full h-fit top-0 right-0 p-4 lg:p-10" : "p-4"}
                w-full transition-all
                rounded-2xl bg-white dark:bg-(--color-primary-soft) 
            `}
        >
            
            <div 
                className={`
                    flex  items-center justify-between
                    ${isFullScreen ? "text-xl lg:text-3xl mb-5 lg:mb-8" : "text-lg"}
                `}
            >
                جدیدترین دوره ها
                <div 
                    onClick={() => setIsFullScreen(!isFullScreen)}
                    className={`
                        text-[15px] 
                        cursor-pointer flex items-center
                        ${isFullScreen ? 
                        "border border-(--color-danger) text-(--color-danger) hover:bg-(--color-danger) hover:text-white rounded-4xl transition-colors px-4 py-2" :
                        "text-(--color-primary) "
                    }
                    `}
                >
                    {isFullScreen ? "بستن" : " مشاهده همه "}
                    {!isFullScreen && <img src={arrowIcon} className="h-5" />}
                </div>
            </div>

            {isFullScreen && <PanelDashboardCoursesFilter />}

            {/* list guide */}
            <div 
                className="
                    w-full h-13 px-4 
                    bg-(--color-background3) dark:bg-(--color-primary-soft)  text-(--color-body) 
                    rounded-2xl my-5 
                    hidden lg:flex items-center justify-between gap-2
                "
            >

                <div className="w-40">
                    نام دوره
                </div>

                <div className="w-80">
                    درباره دوره
                </div>

                <div className="w-45">
                    اساتید دوره
                </div>

                <div className="w-45">
                    تاریخ برگزاری
                </div>

                <div className="w-50">
                    قیمت دوره
                </div>

                <div></div>
            </div>

            {/* list */}
            <div 
                className={`
                ${isFullScreen ? "h-fit" : " overflow-y-scroll my-scroll max-h-93"}
                max-w-full
                rounded-2xl p-0 lg:p-4 mt-3 lg:mt-0
                flex flex-col items-center gap-0 lg:gap-2
            `}
            >
                {courseList?.map((item) => (
                    <PanelCoursesPackage key={item?.id} course={item}/>
                ))}
            </div>
        </div>
    )
}

export {PanelDashboardBottomPart}