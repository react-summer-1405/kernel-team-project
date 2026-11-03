import { Form, Formik } from "formik"
import telegramIcon from "../../../../assets/icons/panel/telegram-stroke-rounded 2.svg"
import linkedinIcon from "../../../../assets/icons/panel/linkedin-02-stroke-rounded 1.svg"
import { PanelUserLinkField } from "./fields/PanelUserLinkField"
import { useSelector } from "react-redux"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { editProfileInfo } from "../../../../services/api/put-data/editProfile"
import { Fragment, useEffect } from "react"
import toast from "react-hot-toast"
import * as Yup from "yup"
import { useNavigate } from "react-router-dom"

const PanelEditUserLinks = () => {

    const navigate = useNavigate()

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: editProfileInfo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profileInfo"]
            })
        }
    })

    const handleSubmit = (value) => {

        const formData = new FormData()

        formData.append("TelegramLink" , value?.myTelegram)
        formData.append("LinkdinProfile" , value?.myLinkedin)
        formData.append("BirthDay" , userInfo?.birthDay)
        formData.append("Gender" , userInfo?.gender)

        mutate(formData)
    }

    useEffect(() => {
        if (isPending) toast("در حال بار گذاری")
        else if (isSuccess) {
            toast.success("اطلاعات شما با موفقیت بروز شد")
            navigate("/panel/dashboard")
        }
        else if (isError) toast.error("مشکلی پیش آمده" + error.message)
    }, [isPending , isError , error , isSuccess , navigate])

    const validationSchema = Yup.object({
        myTelegram: Yup.string().url("لینک وارد شده معتبر نیست").min(3,"یکم به خودت زحمت بده"),
        myLinkedin: Yup.string().url("لینک وارد شده معتبر نیست").min(3,"خسته نشی"),
    })

    return (
        <Fragment>
            {userInfo && <Formik
                initialValues={{
                    myTelegram: userInfo?.telegramLink, 
                    myLinkedin: userInfo?.linkdinProfile,
                }}
                onSubmit={(value) => handleSubmit(value)}
                validationSchema={validationSchema}
            >
                <Form className="flex flex-col gap-3">
                    <PanelUserLinkField 
                        label="تلگرام" 
                        fieldName="myTelegram" 
                        FieldId="useTelegram" 
                        holder="لینک تلگرام خود را وارد کنید" 
                        icon={telegramIcon}
                    />

                    <PanelUserLinkField 
                        label="لینکدین" 
                        fieldName="myLinkedin" 
                        FieldId="useLinkedin" 
                        holder="لینک لینکدین خود را وارد کنید" 
                        icon={linkedinIcon}
                    />

                    <button 
                        className="
                            py-2.5 px-5 mt-8 w-fit
                            bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                            transition-colors cursor-pointer
                            text-white rounded-4xl text-lg
                        " 
                        type="submit"
                    > 
                        اعمال تغییرات 
                    </button>
                </Form>
            </Formik>}
        </Fragment>
        
    )
}

export {PanelEditUserLinks}