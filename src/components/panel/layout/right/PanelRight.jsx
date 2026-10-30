import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg"
import dashboardIcon from "../../../../assets/icons/panel/dashboard-circle-stroke-rounded 1.svg"
import myCourseIcon from "../../../../assets/icons/panel/book-02-stroke-rounded 1.svg"
import myReserveIcon from "../../../../assets/icons/panel/time-setting-03-stroke-rounded 1.svg"
import myCourseFavIcon from "../../../../assets/icons/panel/book-bookmark-02-stroke-rounded 1.svg"
import myNewsFavIcon from "../../../../assets/icons/panel/file-bookmark-stroke-rounded 1.svg"
import profileIcon from "../../../../assets/icons/panel/user-edit-01-stroke-rounded 1.svg"
import paymentIcon from "../../../../assets/icons/panel/money-send-02-stroke-rounded 1.svg"
import securityIcon from "../../../../assets/icons/panel/security-safe-svgrepo-com.svg"
import userSettingIcon from "../../../../assets/icons/panel/user-settings-01-stroke-rounded 1.svg"
import logoutIcon from "../../../../assets/icons/panel/logout-03-stroke-rounded 1.svg"
import { PanelNavigates } from "./navigates/PanelNavigates"

const PanelRight = () => {
    return (
        <div className="w-70 py-4 rounded-2xl bg-white dark:bg-gray-900 shadow hidden lg:flex flex-col items-center">

            {/* logo */}
            <div className="flex w-fit items-center gap-3">

                {/* logo */}
                <img src={academyLogo} className="w-10"/>

                {/* note */}
                <div className="text-[#3772FF] text-[15px] font-bold hidden lg:block">
                    آکادمی کدنویسی بحر 
                </div>
            </div>

            <div className="w-[85%] mt-8 flex flex-col gap-2">

                <span className="text-(--color-body) text-[14px]">
                    عمومی
                </span>

                <PanelNavigates navigateTo={"/panel/dashboard"} note={"داشبرد"} icon={dashboardIcon}/>
                <PanelNavigates navigateTo={"/panel/myCourses"} note={"دوره من"} icon={myCourseIcon}/>
                <PanelNavigates navigateTo={"/panel/myReserveCourses"} note={"رزرو من"} icon={myReserveIcon}/>
                <PanelNavigates navigateTo={"/panel/myFavCourses"} note={"علاقه‌مندی دوره"} icon={myCourseFavIcon}/>
                <PanelNavigates navigateTo={"/panel/myFavNews"} note={"علاقه‌مندی مقالات"} icon={myNewsFavIcon}/>
                <PanelNavigates navigateTo={"/panel/profile/editProfile"} note={"پروفایل"} icon={profileIcon}/>
            </div>

            <div className="w-[85%] mt-8 flex flex-col gap-2">

                <span className="text-(--color-body) text-[14px]">
                    مالی
                </span>

                <PanelNavigates navigateTo={"/panel/payments"} note={"پرداخت ها"} icon={paymentIcon}/>
            </div>

            <div className="w-[85%] mt-8 flex flex-col gap-2">

                <span className="text-(--color-body) text-[14px]">
                    امنیت
                </span>

                <PanelNavigates navigateTo={"/panel/security"} note={"تنظیمات امنیتی"} icon={securityIcon}/>
            </div>

            {/* accounts */}
            <div className="flex items-center w-[85%] h-11 rounded-4xl text-[15px] text-center mt-20 border border-(--color-Footer)">
            
                <div 
                    className="w-full h-full rounded-4xl shadow flex items-center gap-2 px-3 cursor-pointer"
                >         
                    <img src={userSettingIcon} className="h-[55%]"/>               
                    حساب‌های کابری
                </div>
            </div>

            {/* logout */}
            <div className="flex items-center w-[85%] h-11 rounded-4xl text-[15px] text-center mt-2 border border-(--color-Footer)">
            
                <div 
                    className="w-full h-full rounded-4xl shadow flex items-center gap-2 px-3 cursor-pointer text-(--color-danger)"
                >         
                    <img src={logoutIcon} className="h-[55%]"/>               
                    خروج از حساب
                </div>
            </div>
        </div>
    )
}

export {PanelRight}