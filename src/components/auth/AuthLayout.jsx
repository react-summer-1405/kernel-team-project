import authLayoutLogo from "../../assets/icons/authLayout/authLogo.svg"
import feedbackImage from "../../assets/icons/authLayout/feedback.png"
import modalIcon from "../../assets/icons/authLayout/user-story-stroke-rounded (1) 1.svg"
import { Outlet, useBlocker } from "react-router-dom"
import { AuthStepsHandler } from "./authSteps/AuthStepsHandler"
import { ConfirmModal } from "../common/confirmModal/ConfirmModal"

const AuthLayout = () => {

    const exitBlocker = useBlocker(({currentLocation , nextLocation}) => 
        currentLocation.pathname.startsWith("/auth") && 
        !nextLocation.pathname.startsWith("/auth")
    )

    const handleConfirm = () => {
        exitBlocker.proceed()
    }

    const handleCancel = () => {
        exitBlocker.reset()
    }

    return (
        <div className="w-full min-h-screen flex flex-col md:min-h-0 md:h-fit md:flex-row md:justify-end md:items-center md:py-[5%]" dir="rtl">

            {/* modal */}
            <ConfirmModal 
                exitBlocker={exitBlocker}
                handleConfirm={handleConfirm}
                handleCancel={handleCancel}
                icon={modalIcon} 
                question={"آیا از خروج خود مطمئن هستید؟"} 
                note={"در صورت خروج از سایت اطلاعات وارد شده در این صفحه ذخیره نمیشود"} 
                buttonsNote={"خروج از سایت"}
            />

            {/* logo (mobile) */}
            <img className="order-1 w-8 self-start ms-6 mt-8 md:hidden" src={authLayoutLogo}/>

            {/* panel: mobile = زیر فرم، desktop = پنل خاکستری */}
            <div className="order-3 w-full pt-8 pb-10 md:order-0 md:w-[42%] md:h-full md:fixed md:right-0 md:top-0 md:bg-[#E4E4E4] md:p-0">

                {/* logo (desktop) */}
                <div className="hidden md:flex w-[80%] mx-auto mt-[12%] text-[#3772FF] text-lg font-bold justify-start items-center gap-[8%]">
                    <img className="w-15" src={authLayoutLogo}/>
                    <div> آکادمی کدنویسی بحر </div>
                </div>

                <AuthStepsHandler />

                {/* feedback (desktop) */}
                <img
                    src={feedbackImage}
                    alt="نظرات کاربران"
                    className="hidden md:block absolute bottom-[14%] right-[12.5%] w-[55%] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
                />
            </div>

            {/* form */}
            <div className="order-2 w-full pt-6 flex justify-center items-center md:order-none md:w-[58%] md:h-full md:pt-0 max-md:[&>div]:w-full max-md:[&>div]:flex max-md:[&>div]:justify-center">
                <Outlet />
            </div>
        </div>
    )
}

export {AuthLayout}