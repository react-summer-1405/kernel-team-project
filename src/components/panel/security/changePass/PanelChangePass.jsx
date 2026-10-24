import { Form, Formik } from "formik"
import { PanelPassField } from "../passField/PanelPassField"

const PanelChangePass = () => {
    return (
        <Formik
            initialValues={{currentPass:"" , newPass:""}}
            onSubmit={(value) => console.log(value)}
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