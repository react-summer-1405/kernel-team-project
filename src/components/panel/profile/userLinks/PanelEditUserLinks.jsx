import { Form, Formik } from "formik"
import telegramIcon from "../../../../assets/icons/panel/telegram-stroke-rounded 2.svg"
import linkedinIcon from "../../../../assets/icons/panel/linkedin-02-stroke-rounded 1.svg"
import { PanelUserLinkField } from "./fields/PanelUserLinkField"

const PanelEditUserLinks = () => {
    return (
        <Formik
            initialValues={{
                myTelegram:"", 
                myLinkedin:"",
            }}
            onSubmit={(value) => console.log(value)}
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
        </Formik>
    )
}

export {PanelEditUserLinks}