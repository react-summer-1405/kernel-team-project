
import { useNavigate, useLocation } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { verifyMessageRequest } from "../../../services/api/post-data/Register"
import * as Yup from "yup"
import { TwoStepVerification } from "../twoStepVerification/TwoStepVerification"
import backIcon from "../../../assets/icons/auth/arrow-move-up-left-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import toast from "react-hot-toast"
import { getErrorMessage } from "../getErrorMessage"

const RegisterStep02 = () => {

    const phoneField = {
        name:"PhoneNumber",
        type:"tell",
        holder: "شماره همراه خود را وارد کنید",
        label: "شماره همراه",
    }

    const navigate = useNavigate();
    const location = useLocation();
    const gmail = location.state?.gmail;

    const { mutate, isPending } = useMutation({
            mutationFn: verifyMessageRequest,
            onSuccess: (res, variables) => {
                console.log(res);
                if (res.success === false) {
                    toast.error(res.message || "کد تایید اشتباه است");
                    return;
                }
                toast.success("ایمیل شما تایید شد");
                navigate("/auth/register/step03", {
                    state: {
                        gmail: gmail,
                        PhoneNumber: variables.PhoneNumber,
                    },
                });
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
        twoStepVerification: "",
        PhoneNumber: "",
    }

    const validationSchema = Yup.object({
        twoStepVerification: Yup.string().required("کد دو مرحله ای اجباری است").min(6,"کد دو مرحله ای را کامل وارد کنید").max(6),
    })

    const authProps = {
    verificationField:verificationField,
    initialValue:initialValue,
    validationSchema:validationSchema,
    buttonText:"تایید",
    linkTo:"/auth/register",
    linkNote:"تغییر ایمیل",
    linkIcon: backIcon,
    phoneField: phoneField,
    gmail: gmail,

    onSubmit: (values) => mutate({
        gmail: gmail, 
        verifyCode: values.twoStepVerification,
        PhoneNumber:values.PhoneNumber,
    }),
        isPending: isPending,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-2xl md:text-4xl font-bold mb-2 text-[#272727] md:whitespace-nowrap'>
                به آکادمی بحر خوش اومدی! 😍 
            </h1>

            <p className='text-[#787878] text-sm md:text-lg my-4 md:my-6 p-0 md:p-2'>
                    لطفا کد ارسال شده به ایمیل  را وارد کنید
            </p>

            
            <TwoStepVerification authProps={authProps}/>
        </div>
        </div>
    )
}

export {RegisterStep02}