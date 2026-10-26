import clockIcon from "../../../../assets/icons/panel/dashboard/clock-01-stroke-rounded 2.svg"
import calendarIcon from "../../../../assets/icons/panel/dashboard/calendar-03-stroke-rounded 1.svg"
import { useEffect, useState } from "react"

const PanelDashboardUpperPart = () => {

    const [systemTime, setSystemTime] = useState(new Date())

    useEffect(() => {
        const interval = setInterval(() => {
            setSystemTime(new Date())
        } , 60000)
        
        return () => clearInterval(interval)
    }, [])
    

    return (
        <div className="w-full py-3 flex items-center justify-between">
            
            {/* greeting */}
            <div className="text-3xl font-bold text-shadow-lg w-1/2">
                سلام، صبح‌ بخیر پارسا 😍
            </div>

            {/* time */}
            <div className="w-1/2 flex items-center gap-20">

                {/* time */}
                <div className="flex items-center gap-3">
                    {/* icon */}
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-(--color-body2) shadow flex items-center justify-center">
                        <img src={clockIcon} className="w-[50%]"/>
                    </div>

                    {/* clock */}
                    <div className="font-bold text-shadow-lg">
                        <p className="text-(--color-body) font-normal"> ساعت </p>
                        {systemTime.toLocaleTimeString("en-GB" , {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false
                        })}
                    </div>
                </div>

                {/* date */}
                <div className="flex items-center gap-3">
                    {/* icon */}
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-(--color-body2) shadow flex items-center justify-center">
                        <img src={calendarIcon} className="w-[50%]"/>
                    </div>

                    {/* clock */}
                    <div className="font-bold text-shadow-lg">
                        <p className="text-(--color-body) font-normal"> تاریخ </p>
                        {systemTime.toLocaleDateString("fa-IR-u-ca-persian-nu-latn" , {
                            year: "numeric",
                            month: "long",
                            day: "2-digit"
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export {PanelDashboardUpperPart}