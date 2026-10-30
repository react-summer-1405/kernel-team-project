import * as Yup from "yup"
import { useNavigate, useLocation } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { loginVerifyRequest } from "../../../services/api/post-data/Login"
import { TwoStepVerification } from "../twoStepVerification/TwoStepVerification"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import toast from "react-hot-toast"
import { getErrorMessage } from "../getErrorMessage"
const LoginVerification = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const phoneOrGmail = location.state?.phoneOrGmail;

    const { mutate, isPending } = useMutation({
    mutationFn: loginVerifyRequest,
    onSuccess: (res) => {
        console.log(res);
        if (res.success === false) {
            toast.error(res.message || "کد تایید اشتباه است");
            return;
        }
        toast.success("کد تایید با موفقیت ثبت شد");
    },
    onError: (error) => {
        toast.error(getErrorMessage(error, "کد تایید اشتباه است یا منقضی شده"));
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

    const verificationField = {
        name:"twoStepVerification",
        label:"کد تایید"
    }

    const initialValue = {
        twoStepVerification: ""
    }

    const validationSchema = Yup.object({
        twoStepVerification: Yup.string().required("کد دو مرحله ای اجباری است").min(6,"کد دو مرحله ای را کامل وارد کنید").max(6),
    })

    const authProps = {
        verificationField:verificationField,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:"تایید",
        onSubmit: (values) => mutate({
            code: values.twoStepVerification,
            phoneOrGmail: phoneOrGmail,
            }),
            isPending: isPending,
        }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727]'>
                خوش برگشتی! 👋 
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                لطفا برای ورود به پنل خود ایمیل یا شماره همراه و رمزعبور خود را وارد کنید
            </p>

            <TwoStepVerification authProps={authProps}/>
        </div>
        </div>
    )
}

export {LoginVerification}