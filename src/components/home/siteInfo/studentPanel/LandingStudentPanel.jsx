import { useNavigate } from "react-router-dom"
import panelPic from "../../../../assets/pictures/home/Frame.svg"
const LandingStudentPanel = () => {

    const navigate = useNavigate()

    return (
        <div 
            onClick={() => navigate("/panel/dashboard")}
            className="w-120 h-82 border-2 border-[#E4E4E4] rounded-4xl relative overflow-hidden cursor-pointer"
        >

            <div className="w-[90%] mx-auto mt-5">
                <h1 className="text-3xl font-bold">
                    پنل اختصاصی دانشجو
                </h1>

                <div className="w-[40%] h-fit text-wrap mt-5 text-[#272727] dark:text-[#eee]">
                    پنل های اختصاصی دانشجویی برای مدیریت دوره ها و تمرین ها
                </div>
            </div>

            <img src={panelPic} className="absolute w-[85%] left-0 bottom-0"/>
        </div>
    )
}

export {LandingStudentPanel}