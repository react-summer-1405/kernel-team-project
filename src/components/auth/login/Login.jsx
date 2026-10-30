import { Link, useNavigate  } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { useEffect, useRef, useState } from "react"
import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../../../services/api/post-data/Login";
import * as Yup from "yup"
import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { setItem } from "../../../hooks/local-storage";
import toast from "react-hot-toast"
import { getErrorMessage } from "../getErrorMessage"
const Login = () => {
    const navigate = useNavigate();
    const { mutate, isPending } = useMutation({
    mutationFn: loginRequest,
        onSuccess: (res, variables) => {
        if (res.success === false) {
            toast.error(res.message || "ایمیل یا رمز عبور اشتباه است");
            return;
        }

        if (variables.rememberMe) {
            setItem("token", res.token);
            toast.success("با موفقیت وارد شدید");
            navigate("/");
        } else {
            toast.success("کد تایید برای شما ارسال شد");
            navigate("/auth/loginVerification", {
                state: { phoneOrGmail: variables.phoneOrGmail },
            });
        };
    },
    onError: (error) => {
        toast.error(getErrorMessage(error, "ورود ناموفق بود، ایمیل یا رمز عبور را بررسی کنید"));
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

    const firstField = {
        name:"phoneOrGmail",
        type:"text",
        holder:"شماره همراه یا ایمیل خود را وارد کنید",
        label:"شماره یا ایمیل",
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
        thirdField:true,
        canILook2:canILook,
        setCanILook2:setCanILook,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"ورود به حساب کاربری",
        onSubmit: mutate,
        isPending: isPending,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-2xl md:text-4xl font-bold mb-2 text-[#272727]'>
                خوش برگشتی! 👋 
            </h1>

            <p className='text-[#787878] text-sm md:text-lg my-4 md:my-6 p-0 md:p-2'>
                لطفا برای ورود به پنل خود ایمیل یا شماره همراه و رمزعبور خود را وارد کنید
            </p>

            <AuthSubmit authProps={authProps}/>

            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727]'>
                <h2 className='text-center'>
                    حساب کاربری ندارید؟
                </h2>
                <Link to='/auth/register' className="underline">
                    ایجاد حساب کاربری
                </Link>
            </div>
        </div>
        </div>
    )
}

export {Login}