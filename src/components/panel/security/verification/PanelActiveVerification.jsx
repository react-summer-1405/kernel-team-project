import { Form, Formik } from "formik"
import { PanelSecurityCheckField } from "./checkboxField/PanelSecurityCheckField"
import { PanelVerificationButton } from "./submitButton/PanelVerificationButton"
import * as Yup from "yup"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { editSecuritySetting } from "../../../../services/api/put-data/editProfile"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { PanelActiveTwoStepField } from "./urlFields/PanelActiveTwoStepField"

const PanelActiveVerification = () => {

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: editSecuritySetting,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["getProfileInfo"]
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
        recoveryEmail: Yup.string().email("آدرس ایمیل نامعتبر است").required("وارد کردن ایمیل بازیابی اجباری است"),
        telegramUsername: Yup.string().required("وارد کردن نام کاربری تلگرام اجباری است"),
        twoStepAuth: Yup.boolean()
    })

    return (
        <Formik
            initialValues={{recoveryEmail: "" , telegramUsername: "" , twoStepAuth: false}}
            onSubmit={(values) => mutate(values)}
            validationSchema={validationSchema}
        >
            <Form className="panel-two-step-setting">
                <div className="flex items-center justify-between gap-5 w-full">
                    <PanelActiveTwoStepField 
                        fieldId="emailForTwoStepActive"  
                        label="ایمیل بازیابی"  
                        fieldName="recoveryEmail"  
                        holder="آدرس ایمیل بازیابی خود را وارد کنید"
                    />

                    <PanelActiveTwoStepField 
                        fieldId="telegramForTwoStepActive"  
                        label="نام کاربری تلگرام"  
                        fieldName="telegramUsername"  
                        holder="نام کاربری تلگرام خود را وارد کنید"
                    />
                </div>

                <PanelSecurityCheckField />

                <PanelVerificationButton isPending={isPending} />
            </Form>
        </Formik>
    )
}

export {PanelActiveVerification}