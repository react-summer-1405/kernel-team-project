import { Form, Formik } from "formik"
import { PanelEditShortField } from "./fields/PanelEditShortField"
import { PanelEditBigField } from "./fields/PanelEditBigField"
import { PanelEditLongField } from "./fields/PanelEditLongField"
import { PanelEditRadioField } from "./fields/PanelEditRadioField"

const PanelEditSubmit = () => {

    return (
        <Formik
            initialValues={{
                firstName:"", 
                lastName:"",
                aboutMe:"", 
                phoneNumber:"",
                idNumber:"", 
                birthday:"",
                email:"", 
                myGender:"",
                myLocation:"",
            }}
            onSubmit={(value) => console.log(value)}
        >
            <Form>

                <div className="flex flex-wrap gap-x-12 gap-y-8">

                    {/* first name */}
                    <PanelEditShortField 
                        label={"نام"} 
                        fieldName={"firstName"} 
                        fieldId={"userFname"} 
                        holder={"نام خود را وارد کنید"}
                    />

                    {/* last name */}
                    <PanelEditShortField 
                        label={"نام خانوادگی"} 
                        fieldName={"lastName"} 
                        fieldId={"userLname"} 
                        holder={"نام خانوادگی خود را وارد کنید"}
                    />

                    {/* about me */}
                    <PanelEditBigField 
                        label={"درباره من"} 
                        fieldName={"aboutMe"} 
                        fieldId={"userAbout"} 
                        holder={"یک متن درباره خود را وارد کنید"}
                    />

                    {/* phone */}
                    <PanelEditShortField 
                        label={"شماره همراه"} 
                        fieldName={"phoneNumber"} 
                        fieldId={"userPhoneNumber"} 
                        holder={"شماره همراه خود را وارد کنید"}
                    />

                    {/* user id */}
                    <PanelEditShortField 
                        label={"کد ملی"} 
                        fieldName={"idNumber"} 
                        fieldId={"userId"} 
                        holder={"کد ملی خود را وارد کنید"}
                    />

                    {/* birthday */}
                    <PanelEditShortField 
                        type={"date"}
                        label={"تاریخ تولد"} 
                        fieldName={"birthday"} 
                        fieldId={"userBirthday"} 
                        holder={"تاریخ تولد خود را وارد کنید"}
                    />

                    {/* gender */}
                    <PanelEditRadioField 
                        label={"جنسیت"} 
                        fieldName={"myGender"} 
                    />

                    {/* email */}
                    <PanelEditLongField
                        label={"ایمیل"} 
                        fieldName={"email"} 
                        fieldId={"userEmail"} 
                        holder={"ایمیل خود را وارد کنید"}
                    />

                    {/* location */}
                    <PanelEditBigField 
                        label={"آدرس سکونت"} 
                        fieldName={"myLocation"} 
                        fieldId={"userLocation"} 
                        holder={"آدرس سکونت خود را وارد کنید"}
                    />
                </div>

                <button 
                    className="
                        py-2.5 px-5 mt-8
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

export {PanelEditSubmit}