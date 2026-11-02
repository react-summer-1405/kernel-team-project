import { PanelRight } from "./right/PanelRight"
import { PanelLeft } from "./left/PanelLeft"
import { PanelBottomNav } from "./bottom/PanelBottomNav"

const PanelLayout = () => {
    return (
        <>
            <div className="w-[94%] lg:w-[97%] mt-3 lg:mt-5 mx-auto flex gap-5 pb-24 lg:pb-5" dir="rtl">

                {/* right */}
                <PanelRight />

                {/* left */}
                <PanelLeft />
            </div>

            {/* bottom */}
            <PanelBottomNav />
        </>
    )
}

export {PanelLayout}