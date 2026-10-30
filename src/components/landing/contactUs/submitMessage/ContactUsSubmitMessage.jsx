import { Form, Formik } from "formik"
import { ContactSubmitBigField } from "./fields/ContactSubmitBigField"
import { ContactSubmitNormalField } from "./fields/ContactSubmitNormalField"

const ContactUsSubmitMessage = () => {
    return (
        <Formik
            initialValues={{
                messageToUs: "",
                messageWithName: "",
                messageWithEmail: "",
                messageWithLink: "",
            }}
            onSubmit={(value) => console.log(value)}
        >
            <Form>
                {/* message */}
                <div className="w-550">
                    <ContactSubmitBigField 
                        fieldId="user-message" 
                        label="برای ما پیام ارسال کنید" 
                        fieldName="messageToUs" 
                        holder="آدرس ایمیل شما منتشر نخواهد شد. فیلدهای الزامی علامت گذاری شده اند *"
                    />
                </div>

                {/* user info */}
                <div className="flex items-center flex-wrap gap-4 my-5">

                    <ContactSubmitNormalField 
                        fieldId="user-name" 
                        label="نام" 
                        fieldName="messageWithName" 
                        holder="نام خود را وارد کنید"
                    />

                    <ContactSubmitNormalField 
                        fieldId="user-email" 
                        label="ایمیل"
                        fieldName="messageWithEmail" 
                        holder="ایمیل خود را وارد کنید"
                    />

                    <ContactSubmitNormalField 
                        fieldId="user-link" 
                        label="شماره همراه" 
                        fieldName="messageWithLink" 
                        holder=" شماره همراه خود را وارد کنید "
                    />
                </div>
                
                <button 
                    className="py-2 px-4 rounded-4xl bg-(--color-primary) hover:bg-(--color-primary2) transition-colors cursor-pointer text-white"
                    type="submit"
                >
                    ارسال کنید
                </button>
            </Form>
        </Formik>
    )
}

export {ContactUsSubmitMessage}