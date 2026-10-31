import { useSelector } from "react-redux"
import { PanelDashboardBottomPart } from "./bottom/PanelDashboardBottomPart"
import { PanelDashboardMiddlePart } from "./middle/PanelDashboardMiddlePart"
import { PanelDashboardUpperPart } from "./upper/PanelDashboardUpperPart"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const PanelDashboard = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const userIInfo = useSelector((state) => state.profileInfo?.userInfo)

    console.log(userIInfo)

    return (
        <div ref={layoutRef} className="w-full h-fit py-4 mt-5 flex flex-col gap-5">
            {/* greeting and time */}
            <PanelDashboardUpperPart userFName={userIInfo?.fName}  gender={userIInfo?.gender}/>

            {/* comment date and process */}
            {userIInfo && <PanelDashboardMiddlePart profileCompletionPercentage={userIInfo?.profileCompletionPercentage}/>}

            {/* courses list */}
            <PanelDashboardBottomPart />
        </div>
    )
}

export {PanelDashboard}