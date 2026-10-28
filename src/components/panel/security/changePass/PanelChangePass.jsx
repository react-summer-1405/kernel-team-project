import { Form, Formik } from "formik"
import { PanelPassField } from "../passField/PanelPassField"
import * as Yup from "yup"

const PanelChangePass = () => {

    const validationSchema = Yup.object({
        currentPass: Yup.string().required("وارد کردن رمز عبور فعلی اجباری است"),
        newPass: Yup.string().required("رمز عبور اجباری است").min(6,"رمز عبور قوی تری انتخاب کنید").max(20,"رمز عبورتان طولانی است"),
    })

    return (
        <Formik
            initialValues={{currentPass:"" , newPass:""}}
            onSubmit={(value) => console.log(value)}
            validationSchema={validationSchema}
        >
            <Form>
                <div className="flex items-center justify-between gap-5 w-full">
                    <PanelPassField 
                        fieldId="changePassCurrent"  
                        label="رمز عبور فعلی"  
                        fieldName="currentPass"  
                        holder="رمز عبوری که در حال حاضر استفاده می کنید"
                    />

                    <PanelPassField 
                        fieldId="changePassNew"  
                        label="رمز عبور جدید" 
                        fieldName="newPass"  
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
                >
                    تغییر رمز عبور
                </button>
            </Form>
        </Formik>
    )
}

export {PanelChangePass}