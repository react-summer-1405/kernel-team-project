import { UsersPicturePack } from "./UsersPicturePack"
// import handPic from "../../../../assets/pictures/panel/Hand.svg"
// import FrogPic from "../../../../assets/pictures/panel/Froge – 02.svg"
// import LadyPic from "../../../../assets/pictures/panel/Lady.svg"
// import duckPic from "../../../../assets/pictures/panel/Smeed – 02.svg"
import imageAddOcon from "../../../../assets/icons/panel/image-add-02-stroke-rounded 1.svg"
// import { useState } from "react"
import { useSelector } from "react-redux"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { addProfileImage } from "../../../../services/api/post-data/AddProfileImage"
import { getCurrentPicture } from "../../../../hooks/profile-picture/Index"

const PanelEditPicture = () => {

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: addProfileImage,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["profileInfo"]
            })
        }
    })

    const handlePicture = (e) => {

        const file = e.target.files[0]

        if (!file) return

        const formData = new FormData()

        formData.append("formFile" , file)

        mutate(formData)
    }

    useEffect(() => {
        if (isPending) toast("در حال بار گذاری")
        else if (isSuccess) toast.success("عکس شما با موفقیت اضافه شد")
        else if (isError) toast.error("مشکلی پیش آمده" + error.message)
    }, [isPending , isError , error , isSuccess])

    return (
        <div className="w-full h-fit flex flex-wrap items-center gap-5">
            {userInfo?.userPicture?.map((item) => (
                <UsersPicturePack
                    key={item?.id}
                    picture={item}
                    isSet={item?.puctureAddress === getCurrentPicture(userInfo)}
                />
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