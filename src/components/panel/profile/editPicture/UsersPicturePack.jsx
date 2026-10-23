import optionsIcon from "../../../../assets/icons/panel/more-vertical-circle-01-stroke-rounded 1.svg"
import tikIcon from "../../../../assets/icons/panel/tick-03-stroke-rounded 1.svg"
import deleteIcon from "../../../../assets/icons/panel/delete-02-stroke-rounded 1.svg"
import checkmarkIcon from "../../../../assets/icons/panel/checkmark-circle-02-stroke-rounded 1.svg"
import { useState } from "react"

const UsersPicturePack = ({picture}) => {

    const [optionsModal, setOptionsModal] = useState(false)

    return (
        <div className="w-60 h-60 bg-(--color-primary2) rounded-2xl flex items-end justify-center relative">

            <img src={picture?.imgSrc} className="w-[70%]" />

            <div className="absolute top-1.5 right-1.5 flex items-center gap-2">

                <div 
                    className="w-10 h-10 rounded-full bg-(--color-background) flex items-center relative"
                >

                    <img
                        src={optionsIcon} 
                        className="h-[75%] mx-auto cursor-pointer" 
                        onClick={() => setOptionsModal(!optionsModal)}
                    />

                    {optionsModal && <div className="bg-white w-45 rounded-2xl absolute top-10 text-[15px] py-2 px-2 flex flex-col gap-2">

                        {!picture?.isSet && <div className="pb-2 border-b border-(--color-Footer) flex gap-1 items-center cursor-pointer">
                            <img src={checkmarkIcon} className="h-[90%]" />
                            انتخاب عکس اصلی
                        </div>}

                        <div className="text-(--color-danger) flex gap-1 items-center cursor-pointer">
                            <img src={deleteIcon} className="h-[90%]" />
                            حذف عکس
                        </div>
                    </div>}
                </div>

                {picture?.isSet && 
                    <div className="w-10 h-10 rounded-full bg-(--color-done2) flex items-center">
                        <img src={tikIcon} className="h-[75%] mx-auto" />
                    </div>
                }
            </div>
        </div>
    )
}

export {UsersPicturePack}