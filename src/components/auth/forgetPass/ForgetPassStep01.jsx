import { Link } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
const ForgetPassStep01 = () => {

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
        name:"gmail",
        type:"email",
        holder:"ایمیل خود را وارد کنید",
        label:"ایمیل",
        icon: mailIcon
    }
    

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
        
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"ارسال لینک",
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                فراموشی رمزعبور؟🔐
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                اگر رمزعبور خود را فراموش کرده‌اید ایمیل خود را وارد کنید
                <p>تا لینک صفحه تغییر رمزعبور برای شما ارسال شود</p>
            </p>

            
            <AuthSubmit authProps={authProps}/>
            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727]'>
                <h2 className='text-center'>
                    رمز عبور خود را فراموش نکردید؟
                </h2>
                <Link to='/auth' className="underline">
                    ورود حساب کاربری
                </Link>
            </div>
            
        </div>
        </div>
    )
}

export {ForgetPassStep01}