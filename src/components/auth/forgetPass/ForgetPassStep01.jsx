import { Link, useNavigate  } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { forgetPasswordRequest } from "../../../services/api/post-data/ForgetPass"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import toast from "react-hot-toast"
import { getErrorMessage } from "../getErrorMessage"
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

    const navigate = useNavigate();
    const { mutate, isPending } = useMutation({
    mutationFn: forgetPasswordRequest,
        onSuccess: (res, variables) => {
            console.log(res);
            if (res.success === false) {
                toast.error(res.message || "ارسال لینک ناموفق بود");
                return;
            }
            toast.success("کد بازیابی رمز عبور به ایمیل شما ارسال شد");
            navigate("/auth/forgetPassword/step02", {
                state: { email: variables.email },
            });
        },
            onError: (error) => {
                toast.error(getErrorMessage(error, "ارسال لینک ناموفق بود، ایمیل را بررسی کنید"));
            },
});

    const firstField = {
        name:"gmail",
        type:"email",
        holder:"ایمیل خود را وارد کنید",
        label:"ایمیل",
        icon: mailIcon
    }
    

    const initialValue = {
        gmail: "",
    }

    const validationSchema = Yup.object({
    gmail: Yup.string().email("این فیلد باید به صورت ایمیل پر شود").required("ایمیل اجباری است"),
    })

    const authProps = {
        firstField:firstField,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"ارسال لینک",
        onSubmit: (values) => mutate({
            email: values.gmail,
            baseUrl: "https://localhost:5173/resetpassword",
        }),
            isPending: isPending,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-2xl md:text-4xl font-bold mb-2 text-[#272727] md:whitespace-nowrap'>
                فراموشی رمزعبور؟🔐
            </h1>

            <p className='text-[#787878] text-sm md:text-lg my-4 md:my-6 p-0 md:p-2 md:text-nowrap'>
                اگر رمزعبور خود را فراموش کرده‌اید ایمیل خود را وارد کنید
                <br />
                تا لینک صفحه تغییر رمزعبور برای شما ارسال شود
                
            </p>

            
            <AuthSubmit authProps={authProps}/>
            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727] md:text-nowrap'>
                <h2 className='text-center'>
                    رمز عبور خود را فراموش نکردید؟
                    <Link to='/auth' className="underline text-nowrap">
                    ورود حساب کاربری
                    </Link>
                </h2>
                
            </div>
            
        </div>
        </div>
    )
}

export {ForgetPassStep01}