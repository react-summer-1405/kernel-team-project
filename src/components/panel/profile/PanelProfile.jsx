import { Link, Outlet } from "react-router-dom"
import addImgIcon from "../../../assets/icons/panel/dashboard/image-add-02-stroke-rounded 1.svg"
import { ProfileUserInfo } from "./userInfo/ProfileUserInfo"
import { ProfileNavigates } from "./navigates/ProfileNavigates"
import { useSelector } from "react-redux"
import userIcon from "../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { useRef } from "react"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const PanelProfile = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    return (
        <div ref={layoutRef} className="pt-30 bg-(--color-primary) w-full h-fit rounded-2xl mt-5 shadow-lg overflow-hidden">
            <div className="w-full py-4 bg-white dark:bg-gray-800 flex flex-col gap-5">
                
                {/* profile pic */}
                <div 
                    className="
                        w-35 h-35 mr-5 -mt-20 rounded-full 
                        bg-(--color-primary2) border-6 border-white 
                        relative 
                        flex justify-center items-center
                    "
                >
                    <img 
                        src={userInfo?.currentPictureAddress == null ? userIcon :
                        userInfo?.currentPictureAddress} 
                        className="w-full h-full rounded-full" 
                    />
                    <Link 
                        to={"/panel/profile/profilePicture"} 
                        className="
                            absolute bottom-1 right-2 
                            w-7 h-7 rounded-full bg-(--color-primary2) 
                            border-3 border-white 
                            flex justify-center items-center
                        "
                    >
                        <img src={addImgIcon} className="w-[70%]"/>
                    </Link>
                </div>

                {/* user info */}
                {userInfo && <ProfileUserInfo 
                    fName={userInfo?.fName} 
                    lName={userInfo?.lName} 
                    phoneNumber={userInfo?.phoneNumber} 
                    gmail={userInfo?.gmail}
                    nationalCode={userInfo?.nationalCode}
                    userAbout={userInfo?.userAbout}
                />}

                {/* navigates */}
                <div className="w-full border-b border-(--color-Footer) text-(--color-body) mt-2">
                    <div className="w-[94%] mx-auto flex items-center gap-6 md:gap-15 overflow-x-auto [scrollbar-width:none]">
                        <ProfileNavigates navTo={"/panel/profile/editProfile"} note={"اطلاعات شخصی"}/>
                        <ProfileNavigates navTo={"/panel/profile/profilePicture"} note={"عکس پروفایل"}/>
                        <ProfileNavigates navTo={"/panel/profile/profileLocation"} note={"آدرس سکونت"}/>
                        <ProfileNavigates navTo={"/panel/profile/profileLinks"} note={"لینک ها"}/>
                    </div>
                </div>

                {/* content */}
                <div className="w-[94%] mx-auto h-fit py-2">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export {PanelProfile}