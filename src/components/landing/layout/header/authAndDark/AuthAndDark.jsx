import { Link } from "react-router-dom"
import darkModeLogo from "../../../../../assets/icons/landingLayout/moon-02-stroke-rounded 1.svg"
import lightModeLogo from "../../../../../assets/icons/landingLayout/icons8-sun-250.svg"

const AuthAndDark = ({isDark , setIsDark , parentStyle}) => {
    return (
        <div className={parentStyle}>

            {/* dark mode */}
            <div 
                onClick={() => setIsDark(!isDark)}
                className={`
                    w-12 h-12 rounded-full 
                    shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
                    dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff] 
                    flex justify-center items-center 
                    cursor-pointer transition-all
                    bg-(image:--dark-icon) bg-center bg-size-[50%] bg-no-repeat
                    dark:bg-(image:--light-icon) dark:bg-size-[60%]
                `}
                style={{
                    "--dark-icon": `url("${darkModeLogo}")`,
                    "--light-icon": `url("${lightModeLogo}")`,
                }}
            >
            </div>

            {/* link to auth */}
            <Link to={"/auth"} className="bg-[#3772FF] hover:bg-[#0651ff] transition-colors py-3 px-5 text-[#FEFDFF] rounded-4xl">
                ورود یا ثبت نام
            </Link>
        </div>
    )
}

export {AuthAndDark}