import { Link } from "react-router-dom"
import { DarkModeBtn } from "./DarkModeBtn"

const AuthAndDark = ({parentStyle}) => {
    return (
        <div className={parentStyle}>

            {/* dark mode */}
            <DarkModeBtn />

            {/* link to auth */}
            <Link to={"/auth"} className="bg-[#3772FF] hover:bg-[#0651ff] transition-colors py-3 px-5 text-[#FEFDFF] rounded-4xl">
                ورود یا ثبت نام
            </Link>
        </div>
    )
}

export {AuthAndDark}