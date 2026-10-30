import { Form, Formik } from "formik"
import { PanelEditShortField } from "./fields/PanelEditShortField"
import { PanelEditBigField } from "./fields/PanelEditBigField"
import { PanelEditLongField } from "./fields/PanelEditLongField"
import { PanelEditRadioField } from "./fields/PanelEditRadioField"
import { Fragment, useEffect, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { editProfileInfo } from "../../../../../services/api/put-data/editProfile"
import toast from "react-hot-toast"
import * as Yup from "yup"
import { useNavigate } from "react-router-dom"

const PanelEditSubmit = ({ userInfo }) => {

    const navigate = useNavigate()

    const [gender, setGender] = useState(userInfo?.gender)

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: editProfileInfo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profileInfo"]
            })
        }
    })

    useEffect(() => {
        setGender(userInfo?.gender)
    }, [userInfo])

    const handleSubmit = (value) => {
        const formData = new FormData()

        formData.append("LName" , value?.lastName)
        formData.append("FName" , value?.firstName)
        formData.append("UserAbout" , value?.aboutMe)
        formData.append("NationalCode" , value?.idNumber)
        formData.append("BirthDay" , value?.birthday)
        formData.append("Gender" , gender)
        formData.append("HomeAdderess" , value?.myLocation)

        mutate(formData)
    }

    useEffect(() => {
        if (isPending) toast("در حال بار گذاری")
        else if (isSuccess) {
            toast.success("اطلاعات شما با موفقیت بروز شد")
            navigate("/panel/profile/profilePicture")
        }
        else if (isError) toast.error("مشکلی پیش آمده" + error.message)
    }, [isPending , isError , error , isSuccess , navigate])

    const validationSchema = Yup.object({
        firstName: Yup.string().required("وارد کردن نامتان اجباری است").min(3,"یکم به خودت زحمت بده").max(20 , "دیگه تومار ننویس که"),
        lastName: Yup.string().required("وارد کردن نام خانوادگیتان اجباری است").min(3,"خسته نشی").max(20 , "چخبره؟"),
        aboutMe: Yup.string().max(440 , "از رو نمیری نه؟"),
        idNumber: Yup.string().max(10 , "شما کد ملی هاتون چند رقمیه مگه؟"),
        birthday: Yup.date().required("وارد کردن تاریخ تولدتان اجباری است"),
        myGender: Yup.boolean(),
        myLocation: Yup.string().max(50,"داری با خودت چیکار میکنی؟"),
    })

    return (
        <Fragment>
            {userInfo && <Formik
                initialValues={{
                    firstName: userInfo?.fName == null ? "" : userInfo?.fName, 
                    lastName: userInfo?.lName == null ? "" : userInfo?.lName,
                    aboutMe: userInfo?.userAbout == null ? "" : userInfo?.userAbout, 
                    phoneNumber: userInfo?.phoneNumber,
                    idNumber: userInfo?.nationalCode == null ? "" : userInfo?.nationalCode, 
                    birthday: userInfo?.nationalCode == null ? "" : userInfo?.birthDay,
                    email: userInfo?.email == null ? "" : userInfo?.email, 
                    myGender: gender,
                    myLocation: userInfo?.homeAdderess == null ? "" : userInfo?.homeAdderess,
                }}
                validationSchema={validationSchema}
                onSubmit={(value) => {
                    handleSubmit(value)
                }}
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
                            gender={gender}
                            setGender={setGender}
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
                        disabled={isPending}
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
            </Formik>}
        </Fragment>
    )
}

export {PanelEditSubmit}