import { PanelDashboardBottomPart } from "./bottom/PanelDashboardBottomPart"
import { PanelDashboardMiddlePart } from "./middle/PanelDashboardMiddlePart"
import { PanelDashboardUpperPart } from "./upper/PanelDashboardUpperPart"

const PanelDashboard = () => {
    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">
            
            {/* greeting and time */}
            <PanelDashboardUpperPart />

            {/* comment date and process */}
            <PanelDashboardMiddlePart />

            {/* courses list */}
            <PanelDashboardBottomPart />
        </div>
    )
}

export {PanelDashboard}