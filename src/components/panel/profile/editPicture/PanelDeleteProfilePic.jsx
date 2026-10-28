import { useMutation, useQueryClient } from "@tanstack/react-query"
import deleteIcon from "../../../../assets/icons/panel/delete-02-stroke-rounded 1.svg"
import { deleteUserImage } from "../../../../services/api/delete-data/DeleteUserImage"
import { useEffect } from "react"
import toast from "react-hot-toast"

const PanelDeleteProfilePic = ({picId}) => {

    const queryClient = useQueryClient()
    
        const {mutate , isPending , isError , error , isSuccess} = useMutation({
            mutationFn: deleteUserImage,
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey:["profileInfo"]
                })
            }
        })
    
        const handleImgDelete = () => {
            const formData = new FormData()
    
            formData.append("DeleteEntityId" , picId)
    
            mutate(formData)
        }


    useEffect(() => {
        if (isPending) toast("در حال بار گذاری")
        else if (isSuccess) toast.success("اطلاعات شما با موفقیت انجام شد")
        else if (isError) toast.error("مشکلی پیش آمده" + error.message)
    }, [isPending , isError , error , isSuccess])

    return (
        <div 
            onClick={handleImgDelete}
            className="text-(--color-danger) flex gap-1 items-center cursor-pointer"
        >
            <img src={deleteIcon} className="h-[90%]" />
            حذف عکس
        </div>
    )
}

export {PanelDeleteProfilePic}