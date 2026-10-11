import * as Yup from "yup"
import { TwoStepVerification } from "../twoStepVerification/TwoStepVerification"
import mailIcon from "../../../assets/icons/auth/arrow-move-up-left-stroke-rounded 1.svg"


const RegisterStep02 = () => {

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
    linkTo:"/auth/register",
    linkNote:"تغییر شماره همراه",
    icon: mailIcon

    }

    return (
        <div className="w-[88%] md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                به آکادمی بحر خوش اومدی! 😍 
            </h1>

            <p className='text-[#787878] text-ms my-4 md:my-6 py-1 md:py-2 whitespace-nowrap'>
                    لطفا کد ارسال شده به شماره <span dir='ltr' className='text-[#3772ff]'>09382235050</span> را وارد کنید
            </p>

            
            <TwoStepVerification authProps={authProps}/>
        </div>
    )
}

export {RegisterStep02}