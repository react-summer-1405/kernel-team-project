import { PanelEditSubmit } from "./editSubmit/PanelEditSubmit"
import { PanelEditProcess } from "./process/PanelEditProcess"

const PanelEditProfile = () => {
    return (
        <div className="w-full h-fit flex flex-col gap-8 md:flex-row md:justify-between">

            {/* right */}
            <div className="w-full md:w-[70%] h-fit">
                <PanelEditSubmit />
            </div>

            {/* left */}
            <PanelEditProcess />
        </div>
    )
}

export {PanelEditProfile}