import { Link, useNavigate  } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { registerRequest } from "../../../services/api/post-data/Register";
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import useAuthMutation from "../../../hooks/auth-mutation/Index";
const RegisterStep01 = () => {


    const navigate = useNavigate();

    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: registerRequest,
        successMessage: "کد تایید به ایمیل شما ارسال شد",
        onSuccess: (res, variables) => {
            navigate("/auth/register/step02",{ state: {gmail: variables.gmail}});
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
        buttonText:"ارسال کد تایید",
        onSubmit: mutate,
        isPending: isPending,
        errorMessage: errorMessage,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                به آکادمی بحر خوش اومدی!😍
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                لطفا برای ثبت نام ایمیل خود را وارد کنید تا برای شما کد  
                <br/>
                تایید ارسال شود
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