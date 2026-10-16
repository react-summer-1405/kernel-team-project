import rowWarpIcon from "../../../../../assets/icons/courses/grid-view-svgrepo-comLight.svg"
import colIcon from "../../../../../assets/icons/courses/layout-3-row-stroke-rounded 1.svg"
import cancelIcon from "../../../../../assets/icons/courses/cancel-01-stroke-rounded 1.svg"
import { CoursesSortRadio } from "./sortRadios/CoursesSortRadio"
import { useState } from "react"

const CoursesSort = () => {

    const [radioSelected, setRadioSelected] = useState("")

    return (
        <div className="w-max h-fit flex justify-center items-center gap-5">
            
            {/* style */}
            <div className="w-18 h-fit flex justify-center gap-2">
                
                {/* row-warp */}
                <div className="w-5 h-5 cursor-pointer">
                    <img src={rowWarpIcon} className="w-full" />
                </div>

                {/* col */}
                <div className="w-5 h-5 cursor-pointer">
                    <img src={colIcon} className="w-full" />
                </div>
            </div>

            <span className="w-0.5 h-6 bg-(--color-body)"></span>

            {/* radio */}
            <div className="flex justify-center items-center gap-2">

                <span className="text-(--color-body)">ترتیب</span>

                <CoursesSortRadio 
                    id={"courseSort1"} 
                    value={"پرطرفدار ترین"} 
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />

                <CoursesSortRadio 
                    id={"courseSort2"} 
                    value={"محبوب ‌ترین"} 
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />

                <CoursesSortRadio 
                    id={"courseSort3"} 
                    value={"پرامتیاز ترین"} 
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />
            </div>

            <span className="w-0.5 h-6 bg-(--color-body)"></span>

            {/* delete sort */}
            {radioSelected && <button 
                onClick={() => setRadioSelected("")}
                className="
                    flex justify-center items-center gap-2
                    text-(--color-danger) border border-(--color-danger)
                    px-3 py-1 rounded-4xl text-[15px] cursor-pointer
                "
            >
                <img src={cancelIcon} className="h-[70%]"/>
                حذف
            </button>}
        </div>
    )
}

export {CoursesSort}