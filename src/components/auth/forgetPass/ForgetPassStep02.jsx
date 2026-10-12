import { Link } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { useEffect, useRef, useState } from "react"
import * as Yup from "yup"
import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const ForgetPassStep02 = () => {

    const layoutRef = useRef(null);

useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const [canILook , setCanILook] = useState(false)
    const [letMeSeePassword , setLetMeSeePassword] = useState("password")



    const firstField = {
        name:"password",
        type:"letMeSeePassword",
        holder:"رمز عبور جدید خود را وارد کنید",
        label:"رمز عبور",
        icon: passIcon
    }

    const secondField = {
        name:"password",
        type: letMeSeePassword,
        holder:"رمزعبور جدید خود را دوباره وارد کنید",
        label:"تکرار رمز عبور",
        icon: passIcon
    }

    const handleVisiblePassword = () => {
        if (!canILook) {
            setLetMeSeePassword("password")
        }else {
            setLetMeSeePassword("text")
        }
    }

    useEffect(() => {
        handleVisiblePassword()
    }, [canILook])


    

    const initialValue = {
        phoneOrGmail: "",
        password: "",
        rememberMe: false,
    }

    const validationSchema = Yup.object({
    phoneOrGmail: Yup.string().email("این فیلد باید به صورت ایمیل پر شود").required("ایمیل اجباری است"),
    password: Yup.string().required("رمز عبور اجباری است").min(6,"رمز عبور قوی تری انتخاب کنید").max(20,"رمز عبورتان طولانی است"),
    })

    const authProps = {
        firstField:firstField,
        secondField:secondField,
        canILook1:canILook,
        canILook2:canILook,
        setCanILook1:setCanILook,
        setCanILook2:setCanILook2,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"تایید رمز عبور",
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                رمز عبور جدید🔐
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                اگر رمزعبور خود را فراموش کرده‌اید ایمیل خود را وارد کنید
                <p>تا لینک صفحه تغییر رمزعبور برای شما ارسال شود</p>
            </p>
            
            
            <AuthSubmit authProps={authProps}/>
            
            
        </div>
        </div>
    )
}

export {ForgetPassStep02}