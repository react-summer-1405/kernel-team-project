import { PanelEditSubmit } from "./editSubmit/PanelEditSubmit"
import { PanelEditProcess } from "./process/PanelEditProcess"

const PanelEditProfile = () => {
    return (
        <div className="w-full h-fit flex justify-between">

            {/* right */}
            <div className="w-[70%] h-fit">
                <PanelEditSubmit />
            </div>

            {/* left */}
            <PanelEditProcess />
        </div>
    )
}

export {PanelEditProfile}