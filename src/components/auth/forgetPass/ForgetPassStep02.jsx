import { Link, useLocation, useNavigate } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { useEffect, useRef, useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { ResetPasswordRequest } from "../../../services/api/post-data/ForgetPass"
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import toast from "react-hot-toast"
import { getErrorMessage } from "../getErrorMessage"
const ForgetPassStep02 = () => {


    const navigate = useNavigate();
    const location = useLocation();
    const gmail = location.state?.email;

    const { mutate, isPending } = useMutation({
            mutationFn: ResetPasswordRequest,
            onSuccess: (res) => {
                console.log(res);
                if (res.success === false) {
                    toast.error(res.message || "تغییر رمز عبور ناموفق بود");
                    return;
                }
                toast.success("رمز عبور با موفقیت تغییر کرد");
                navigate("/auth");
            },
            onError: (error) => {
                toast.error(getErrorMessage(error, "تغییر رمز عبور ناموفق بود، کد را بررسی کنید"));
            },
    });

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


    const codeField = {
    name: "resetValue",
    type: "text",
    holder: "کد ارسال شده را وارد کنید",
    label: "کد تایید",
    icon: mailIcon
}

    const firstField = {
        name:"password",
        type:letMeSeePassword,
        holder:"رمز عبور جدید خود را وارد کنید",
        label:"رمز عبور",
        icon: passIcon
    }

    const secondField = {
        name:"confirmPassword",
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
        confirmPassword: "",
        password: "",
        resetValue:"",
    }

    const validationSchema = Yup.object({
    password: Yup.string().required("رمز عبور اجباری است").min(6, "رمز عبور قوی تری انتخاب کنید").max(20, "رمز عبورتان طولانی است"),
    confirmPassword: Yup.string().required("تکرار رمز عبور اجباری است").oneOf([Yup.ref("password")], "رمزها یکسان نیستند"),
    resetValue: Yup.string().required("کد اجباری است"),
})

    const authProps = {
        firstField:firstField,
        secondField:secondField,
        codeField: codeField,
        canILook1:canILook,
        canILook2:canILook,
        setCanILook1:setCanILook,
        setCanILook2:setCanILook,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"تایید رمز عبور",
        onSubmit: (values) => mutate({
            gmail: gmail,
            newPassword: values.password,
            resetValue: values.resetValue,
        }),
        isPending: isPending,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-2xl md:text-4xl font-bold mb-2 text-[#272727] md:whitespace-nowrap'>
                رمز عبور جدید🔐
            </h1>
            <div className="md:text-nowrap">
                <p className='text-[#787878] text-sm md:text-lg my-4 md:my-6 p-0 md:p-2'>
                    اگر رمزعبور خود را فراموش کرده‌اید ایمیل خود را وارد کنید
                    <br/>
                    تا لینک صفحه تغییر رمزعبور برای شما ارسال شود
                </p>
            </div>
            
            <AuthSubmit authProps={authProps}/>
            
            
        </div>
        </div>
    )
}

export {ForgetPassStep02}