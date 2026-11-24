import { Form, Formik } from "formik"
import { PanelPassField } from "../passField/PanelPassField"
import * as Yup from "yup"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { changePasswordRequest } from "../../../../services/api/post-data/changePass"
import { useEffect } from "react"
import toast from "react-hot-toast"

const PanelChangePass = () => {

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: changePasswordRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profileInfo"]
            })
        }
    })

    useEffect(() => {
        if (isPending) toast("در حال بار گذاری")
        else if (isSuccess) {
            toast.success("اطلاعات شما با موفقیت بروز شد")
        }
        else if (isError) toast.error("مشکلی پیش آمده" + error.message)
    }, [isPending , isError , error , isSuccess])

    const validationSchema = Yup.object({
        oldPassword: Yup.string().required("وارد کردن رمز عبور فعلی اجباری است"),
        newPassword: Yup.string().required("رمز عبور اجباری است").min(6,"رمز عبور قوی تری انتخاب کنید").max(20,"رمز عبورتان طولانی است"),
    })

    return (
        <Formik
            initialValues={{oldPassword:"" , newPassword:""}}
            onSubmit={(values) =>  mutate(values)}
            validationSchema={validationSchema}
        >
            <Form className="panel-change-pass">
                <div className="flex items-center justify-between gap-5 w-full">
                    <PanelPassField 
                        fieldId="changePassCurrent"  
                        label="رمز عبور فعلی"  
                        fieldName="oldPassword"  
                        holder="رمز عبوری که در حال حاضر استفاده می کنید"
                    />

                    <PanelPassField 
                        fieldId="changePassNew"  
                        label="رمز عبور جدید" 
                        fieldName="newPassword"  
                        holder="رمز عبور شامل ارقام و حروف"
                    />
                </div>
                

                <button 
                    className="
                        py-2 px-4 rounded-4xl mt-6
                        bg-(--color-primary) hover:bg-(--color-primary2) 
                        cursor-pointer text-white transition-colors
                    " 
                    type="submit"
                    disabled={isPending}
                >
                    تغییر رمز عبور
                </button>
            </Form>
        </Formik>
    )
}

export {PanelChangePass}