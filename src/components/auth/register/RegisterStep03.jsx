import { useLocation, useNavigate } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { useEffect, useRef, useState } from "react"
import { register } from "../../../services/api/post-data/Register"
import * as Yup from "yup"
import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useAuthMutation from "../../../hooks/auth-mutation/Index"


const RegisterStep03 = () => {

    const navigate = useNavigate();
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

    const location = useLocation();
    const gmail = location.state?.gmail || "";
    const PhoneNumber = location.state?.PhoneNumber || "";
    console.log(gmail,PhoneNumber,("اطلاعات منتقل شده :"));

    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: register,
        successMessage: "ثبت نام با موفقیت انجام شد، حالا وارد شوید",
        onSuccess: () => {
            if (sessionStorage.getItem("addingAccount")) {
                sessionStorage.removeItem("addingAccount")
                navigate("/panel/dashboard", { state: { skipExitBlocker: true } });
                return
            }
            navigate("/auth");
        },
    });

    const firstField = {
        name:"gmail",
        type:"email",
        holder:"ایمیل خود را وارد کنید",
        label:"ایمیل",
        icon: mailIcon
    }

    const secondField = {
        name:"password",
        type: letMeSeePassword,
        holder:"رمزعبور خود را وارد کنید",
        label:"رمزعبور",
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
        gmail: gmail,
        password: "",
        phoneNumber: PhoneNumber,
        rememberMe: false,
    }

    const validationSchema = Yup.object({
    gmail: Yup.string().email("ایمیل معتبر وارد کنید").required("ایمیل اجباری است"),
    password: Yup.string().required("رمز عبور اجباری است").min(6,"رمز عبور قوی تری انتخاب کنید").max(20,"رمز عبورتان طولانی است"),
    })

    const authProps = {
        firstField:firstField,
        secondField:secondField,
        canILook2:canILook,
        setCanILook2:setCanILook,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"ثبت اطلاعات",
        onSubmit: (values) => {
            mutate({
                gmail: values.gmail,
                password: values.password,
                phoneNumber: values.phoneNumber,
            });
        },
        isPending: isPending,
        errorMessage: errorMessage,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                به آکادمی بحر خوش اومدی! 😍
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                لطفا اطلاعات شخصی حساب کاربری خود را وارد کنید 
            </p>

            <AuthSubmit authProps={authProps}/>

            
        </div>
        </div>
    )
}

export {RegisterStep03}