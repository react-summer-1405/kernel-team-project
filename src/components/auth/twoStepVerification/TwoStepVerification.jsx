import { Form, Formik } from "formik"
import { useMutation } from "@tanstack/react-query"
import { VerificationField } from "../authSubmit/verificationField/VerificationField"
import timeIcon from "../../../assets/icons/auth/time-quarter-pass-stroke-rounded 1.svg"
import { Link } from "react-router-dom"
import { NormalField } from "../authSubmit/normalField/NormalField"

const TwoStepVerification = ({authProps}) => {

    const {
        verificationField ,
        linkTo = undefined,
        linkIcon = undefined,
        linkNote = undefined,
        initialValue, 
        validationSchema , 
        buttonText,
        onSubmit,
        isPending,
        
    } = authProps

    const verifyMutation = useMutation({
    mutationFn: async (value) => {
        const response = await fetch(
            `${import.meta.env.VITE_BASE_URL}/Sign/VerifyMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gmail: authProps.gmail,
                    verifyCode: value.twoStepVerification,
                }),
            }
        )

        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.message || "تأیید کد ناموفق بود")
        }

        return data
    },
})

    return (
        <Formik
            initialValues={initialValue}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
        >
            <Form>
                {verifyMutation.isError && 
                <p className="mt-3 text-red-500">
                    {verifyMutation.error.message}
                </p>
                }
                {authProps.phoneField && <NormalField fieldDetails={authProps.phoneField}/>}
                <VerificationField verificationField={verificationField}/>

                <button
                    type="submit"
                    disabled={isPending}
                    className="
                        w-full h-[14%] bg-[#3772FF] hover:bg-[#0651ff] 
                        font-bold py-[2.5%] mt-[5%] rounded-4xl cursor-pointer
                        text-white transition-all
                        flex items-center justify-center gap-2
                        disabled:opacity-70 disabled:cursor-not-allowed
                    "
                >
                    {isPending && (
                        <span className="size-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    )}
                    {isPending ? "در حال انجام..." : buttonText}
                </button>

                <div className="flex items-center mt-[4%]">
                        {/* the timer */}
                        <div
                            className='
                                flex justify-center items-center gap-2 
                                px-[3%] py-[1.5%] bg-[#3772FF3B]
                                rounded-3xl transition-all
                            '
                        >
                            <img src={timeIcon} alt="" />
                            <span className="text-sm md:text-md text-[#3772FF] mr-auto font-bold text-center">
                                02:20
                            </span>
                        </div>
                        <div className='mr-[2%] text-[#3772FF] underline font-bold cursor-pointer'>ارسال مجدد کد</div>

                    {linkTo && <Link
                        to={linkTo}
                        className='
                            flex justify-center items-center gap-2 
                            mr-auto px-[3%] py-[1.5%] bg-[#3772FF3B] hover:bg-[#0b44c852]
                            rounded-3xl cursor-pointer transition-all
                        '
                    >
                        <img src={linkIcon}/>
                        <span className="text-sm md:text-md text-[#3772FF] mr-auto font-bold text-center">
                            {linkNote}
                        </span>
                    </Link>}
                </div>
            </Form>
        </Formik>
    )
}

export {TwoStepVerification}