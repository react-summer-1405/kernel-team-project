import { PanelChangePass } from "./changePass/PanelChangePass"
import { PanelActiveVerification } from "./verification/PanelActiveVerification"

const PanelSecurity = () => {
    return (
        <div className="panel-security-page w-full h-fit p-10 bg-white dark:bg-gray-800 rounded-2xl my-5 shadow-lg overflow-hidden flex flex-col gap-10">
            
            {/* change pass */}
            <PanelChangePass />

            {/* two step verification */}
            <PanelActiveVerification />
        </div>
    )
}

export {PanelSecurity}