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
import { Fragment, useState } from "react"
import { ConfirmModal } from "../../../common/confirmModal/ConfirmModal"
import { removeItem } from "../../../../hooks/local-storage/index"
import modalIcon from "../../../../assets/icons/authLayout/user-story-stroke-rounded (1) 1.svg"
import { useNavigate } from "react-router-dom"
import { PanelAccountsModal } from "../../accounts/PanelAccountsModal"

const PanelRight = () => {

    const navigate = useNavigate()

    const [showModal, setShowModal] = useState(false)

    const [showAccounts, setShowAccounts] = useState(false)

    const handleConfirm = () => {
        setShowModal(false)
        removeItem("token")
        navigate("/")
    }

    const handleCancel = () => {
        setShowModal(false)
    }

    return (
        <Fragment>

        {/* accounts modal */}
        <PanelAccountsModal showModal={showAccounts} setShowModal={setShowAccounts} />

            {/* modal */}
            <ConfirmModal 
                showModal={showModal}
                handleConfirm={handleConfirm}
                handleCancel={handleCancel}
                icon={modalIcon} 
                question={"آیا از خروج خود مطمئن هستید؟"} 
                note={"در صورت خروج از حساب از این صفحه به صفحه لندینگ منتقل میشوید و نیاز دارید که دوباره لاگین کنید"} 
                buttonsNote={"خروج از حساب"}
            />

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
                    <PanelNavigates 
                        navigateTo={"/panel/profile/editProfile"} 
                        activeWhen={"/panel/profile"}
                        note={"پروفایل"} 
                        icon={profileIcon}
                    />
                         <div className="flex items-center w-full h-11 rounded-4xl text-[15px]">
            <NavLink
              to="/panel/tickets"
              className={({ isPending }) =>
                location.pathname.startsWith("/panel/tickets")
                  ? "w-full h-full rounded-4xl bg-(--color-primary) flex items-center gap-2 px-3 text-white transition-colors shadow-md"
                  : isPending
                    ? "w-full h-full rounded-4xl flex items-center gap-2 px-3"
                    : "w-full h-full rounded-4xl flex items-center gap-2 px-3 transition-colors"
              }
            >
              <Mail size={"20"} />
              تیکت های من
            </NavLink>
          </div>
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
                        onClick={() => setShowAccounts(true)}
                        className="w-full h-full rounded-4xl shadow flex items-center gap-2 px-3 cursor-pointer"
                    >         
                        <img src={userSettingIcon} className="h-[55%]"/>               
                        حساب‌های کاربری
                    </div>
                </div>

                {/* logout */}
                <div 
                    onClick={() => setShowModal(true)}
                    className="flex items-center w-[85%] h-11 rounded-4xl text-[15px] text-center mt-2 border border-(--color-Footer)"
                >
                
                    <div 
                        className="w-full h-full rounded-4xl shadow flex items-center gap-2 px-3 cursor-pointer text-(--color-danger)"
                    >         
                        <img src={logoutIcon} className="h-[55%]"/>               
                        خروج از حساب
                    </div>
                </div>
            </div>
        </Fragment>
        
    )
}

export {PanelRight}
