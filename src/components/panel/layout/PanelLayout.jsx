import { PanelRight } from "./right/PanelRight"
import { PanelLeft } from "./left/PanelLeft"

const PanelLayout = () => {
    return (
        <div className="w-[97%] mt-5 mx-auto flex gap-5" dir="rtl">

            {/* right */}
            <PanelRight />

            {/* left */}
            <PanelLeft />
        </div>
    )
}

export {PanelLayout}