import { useSelector } from "react-redux"
import { PanelDashboardBottomPart } from "./bottom/PanelDashboardBottomPart"
import { PanelDashboardMiddlePart } from "./middle/PanelDashboardMiddlePart"
import { PanelDashboardUpperPart } from "./upper/PanelDashboardUpperPart"

const PanelDashboard = () => {

    const userIInfo = useSelector((state) => state.profileInfo?.userInfo)

    console.log(userIInfo)

    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">
            {/* greeting and time */}
            <PanelDashboardUpperPart userFName={userIInfo?.fName}  gender={userIInfo?.gender}/>

            {/* comment date and process */}
            {userIInfo?.profileCompletionPercentage && 
                <PanelDashboardMiddlePart profileCompletionPercentage={userIInfo?.profileCompletionPercentage}/>
            }

            {/* courses list */}
            <PanelDashboardBottomPart />
        </div>
    )
}

export {PanelDashboard}