import { Form, Formik } from "formik"
import { VerificationField } from "../authSubmit/verificationField/VerificationField"
import timeIcon from "../../../assets/icons/auth/time-quarter-pass-stroke-rounded 1.svg"
import { Link } from "react-router-dom"

const TwoStepVerification = ({authProps}) => {

    const {
        verificationField ,
        linkTo = undefined,
        linkIcon = undefined,
        linkNote = undefined,
        initialValue , 
        validationSchema , 
        buttonText,
    } = authProps

    return (
        <Formik
            initialValues={initialValue}
            onSubmit={ (value) => {
                console.log(value)
            }}
            validationSchema={validationSchema}
        >
            <Form>
                {/* verification field */}
                <VerificationField verificationField={verificationField}/>

                <button
                    type="submit"
                    className="
                        w-full h-[14%] bg-[#3772FF] hover:bg-[#0651ff] 
                        font-bold py-[2.5%] mt-[5%] rounded-4xl cursor-pointer
                        text-white transition-all
                    "
                >
                    {buttonText}
                </button>

                {/* under bottom */}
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

                    {/* link to... */}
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