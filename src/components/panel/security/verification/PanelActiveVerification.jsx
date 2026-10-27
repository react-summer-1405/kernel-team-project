import { Form, Formik } from "formik"
import { PanelPassField } from "../passField/PanelPassField"
import { PanelSecurityCheckField } from "./checkboxField/PanelSecurityCheckField"
import { PanelVerificationButton } from "./submitButton/PanelVerificationButton"
import * as Yup from "yup"

const PanelActiveVerification = () => {

    const validationSchema = Yup.object({
        activeVerification: Yup.string().required("وارد کردن رمز عبور فعلی اجباری است"),
    })

    return (
        <Formik
            initialValues={{activeVerification:"" , twoStepVerification:false}}
            onSubmit={(value) => value.twoStepVerification &&  console.log(value)}
            validationSchema={validationSchema}
        >
            <Form>
                <div className="flex items-center justify-between gap-5 w-full">
                    <PanelPassField 
                        fieldId="verificationPassCurrent"  
                        label="رمز عبور فعلی"  
                        fieldName="activeVerification"  
                        holder="رمز عبوری که در حال حاضر استفاده می کنید"
                    />
                </div>

                <PanelSecurityCheckField />

                <PanelVerificationButton />
            </Form>
        </Formik>
    )
}

export {PanelActiveVerification}