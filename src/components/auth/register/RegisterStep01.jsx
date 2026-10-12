import { Link } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import * as Yup from "yup"
import phoneIcon from "../../../assets/icons/auth/Vector (2).svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
const RegisterStep01 = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });


    const firstField = {
        name:"phoneNumber",
        type:"text",
        holder:"شماره همراه خود را وارد کنید",
        label:"شماره همراه",
        icon: phoneIcon
    }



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
        <div ref={layoutRef}>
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
        </div>
    )
}

export {RegisterStep01}