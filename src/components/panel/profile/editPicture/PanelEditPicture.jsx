import { UsersPicturePack } from "./UsersPicturePack"
import handPic from "../../../../assets/pictures/panel/Hand.svg"
import FrogPic from "../../../../assets/pictures/panel/Froge – 02.svg"
import LadyPic from "../../../../assets/pictures/panel/Lady.svg"
import duckPic from "../../../../assets/pictures/panel/Smeed – 02.svg"
import imageAddOcon from "../../../../assets/icons/panel/image-add-02-stroke-rounded 1.svg"
import { useState } from "react"

const PanelEditPicture = () => {

    const [userPictures , setUserPictures] = useState([
        {id:1 , imgSrc:handPic , isSet:true},
        {id:2 , imgSrc:FrogPic , isSet:false},
        {id:3 , imgSrc:LadyPic , isSet:false},
        {id:4 , imgSrc:duckPic , isSet:false},
    ])

    const handlePicture = (e) => {

        const file = e.target.files[0]

        if (!file) return

        const setNewImage = {
            id: Date.now() , 
            imgSrc: URL.createObjectURL(file) , 
            isSet: false ,
        }

        setUserPictures((prev) => [...prev , setNewImage])
    }

    return (
        <div className="w-full h-fit flex flex-wrap items-center gap-5">
            {userPictures?.map((item) => (
                <UsersPicturePack key={item?.id} picture={item}/>
            ))}

            {/* add image */}
            <label 
                htmlFor="selectNewImage" 
                className="w-60 h-60 rounded-2xl flex flex-col items-center justify-center border-4 border-(--color-Footer) cursor-pointer"
            >
                <img src={imageAddOcon} className="" />
                <h1 className="text-lg"> اضافه کردن عکس </h1>
                <p className="text-[15px] text-(--color-body)"> اندازه فریم ( 236*236 ) </p>
            </label>
            <input 
                type="file"
                id="selectNewImage" 
                accept="image/*" 
                onChange={handlePicture}
                className="hidden"
            />
            </div>
    )
}

export {PanelEditPicture}