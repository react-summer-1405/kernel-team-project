import { useState } from "react"
import { LocationPicker } from "../../../common/locationPicker/LocationPicker"

const PanelEditLocation = () => {

    const [location, setLocation] = useState(null)

    const handleConfirmLocation = () => {
        console.log(location)
    }
    

    return (
        <div className="w-full h-fit py-10">

            <p className="text-[15px] text-(--color-primary)">
                داخل نقشه موقعیت مکانی محل سکونت خود را انتخاب کنید
            </p>

            {/* location */}
            <LocationPicker setLocation={setLocation}/>

            <button
                type="button" 
                onClick={handleConfirmLocation}
                className="
                    px-3 py-2 w-fit 
                    bg-(--color-primary) hover:bg-(--color-primary2) 
                    text-white rounded-4xl 
                    cursor-pointer transition-colors
                "
            >
                تایید موقعیت مکانی
            </button>
        </div>
    )
}

export {PanelEditLocation}