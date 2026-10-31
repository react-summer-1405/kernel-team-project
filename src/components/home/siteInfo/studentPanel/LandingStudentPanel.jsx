import { useNavigate } from "react-router-dom"
import panelPic from "../../../../assets/pictures/home/Frame.svg"
import { getItem } from "../../../../hooks/local-storage/Index";
import toast from "react-hot-toast";
const LandingStudentPanel = () => {

    const navigate = useNavigate()

    const token = getItem("token");

    const handlePanel = () => {
        if (token) {
            navigate("/panel/dashboard")
        }
        else {
            toast("برای دسترسی به این پخش ابتدا لاگین کنید")
        }
    }

    return (
        <div 
            onClick={handlePanel}
            className="w-150 h-82 border-2 border-[#E4E4E4] rounded-4xl relative overflow-hidden cursor-pointer"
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