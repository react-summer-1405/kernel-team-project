import { Link } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
// import { useEffect, useState } from "react"
import * as Yup from "yup"
// import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
// import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import phoneIcon from "../../../assets/icons/auth/Vector (2).svg"

const RegisterStep01 = () => {

    // const [canILook , setCanILook] = useState(false)
    // const [letMeSeePassword , setLetMeSeePassword] = useState("password")

    const firstField = {
        name:"phoneNumber",
        type:"text",
        holder:"شماره همراه خود را وارد کنید",
        label:"شماره همراه",
        icon: phoneIcon
    }

    // const secondField = {
    //     name:"password",
    //     type: letMeSeePassword,
    //     holder:"رمزعبور خود را وارد کنید",
    //     label:"رمزعبور",
    //     icon: passIcon
    // }

    // const handleVisiblePassword = () => {
    //     if (!canILook) {
    //         setLetMeSeePassword("password")
    //     }else {
    //         setLetMeSeePassword("text")
    //     }
    // }

    // useEffect(() => {
    //     handleVisiblePassword()
    // }, [canILook])
    

    const initialValue = {
        phoneOrGmail: "",
        password: "",
        rememberMe: false,
    }

    const validationSchema = Yup.object({
    phoneOrGmail: Yup.string().email("این فیلد باید به صورت شماره پر شود").required("ایمیل اجباری است"),
    password: Yup.string().required("رمز عبور اجباری است").min(6,"رمز عبور قوی تری انتخاب کنید").max(20,"رمز عبورتان طولانی است"),
    })

    const authProps = {
        firstField:firstField,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"ارسال کد تایید",
    }

    return (
        <div className="w-[88%] md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                به آکادمی بحر خوش اومدی!😍
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                لطفا برای ثبت نام شماره همراه خود را وارد کنید تا برای شما کد   
            </p>

            <AuthSubmit authProps={authProps}/>

            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727]'>
                <h2 className='text-center'>
                    حساب کاربری دارید؟
                </h2>
                <Link to='/auth' className="underline">
                    ورود به حساب کاربری
                </Link>
            </div>
        </div>
    )
}

export {RegisterStep01}