import { Form, Formik } from "formik"
import { PanelPassField } from "../passField/PanelPassField"
import { PanelSecurityCheckField } from "./checkboxField/PanelSecurityCheckField"

const PanelActiveVerification = () => {
    return (
        <Formik
            initialValues={{activeVerification:"" , twoStepVerification:false}}
            onSubmit={(value) => {
                if (value.twoStepVerification) {
                    console.log(value)
                }
            }}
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

                <button 
                    className="
                        py-2 px-4 rounded-4xl mt-6
                        bg-(--color-primary) hover:bg-(--color-primary2) 
                        cursor-pointer text-white transition-colors
                    " 
                    type="submit"
                >
                    ذخیره تنظیمات امینی
                </button>
            </Form>
        </Formik>
    )
}

export {PanelActiveVerification}