import { useState } from "react"
import { buildStyles, CircularProgressbar } from "react-circular-progressbar"
import 'react-circular-progressbar/dist/styles.css';

const PanelEditProcess = () => {

    const [progress] = useState(60)

    return (
        <div className="px-3 py-3 w-full md:w-auto h-fit rounded-2xl flex flex-col items-center md:items-stretch gap-5 border-2 border-(--color-Footer)">

            <p className=""> 
                وضعیت اطلاعات حساب
            </p>

            {/* Percent */}
            <CircularProgressbar 
                styles={buildStyles({
                    pathColor: "#FFC619",
                    trailColor: "#F0F0F0",
                    textColor: "#FFC619",
                })}
                className="w-35 h-35 text-2xl" value={progress} text={`${progress}%`} 
            />

            {/* Note */}
            <div className="w-full max-w-55 h-fit text-center text-[#FFC619] text-[14px]">
                {progress == 100 ? "پروفایل شما کامل است:)" : progress > 79 ? ` شما بیشتر از ${"%" + progress} پروفایل خود را تکمیل کرده اید ` : "برای شرکت در دوره ها باید حداقل ٪ ۸۰ از پروفایل خود را تکمیل کنید."}
            </div>
        </div>
    )
}

export {PanelEditProcess}