import { ErrorMessage } from "formik"
import { Fragment, useState } from "react"
import OTPInput from "react-otp-input"

const VerificationField = ({verificationField}) => {

    const [otp, setOtp] = useState('')

    return (
        <Fragment>
            <label className="text-xl mr-auto"> {verificationField.label} </label>
            <div dir="ltr" className="mt-[4%]">
                <OTPInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    renderSeparator={<span></span>}
                    renderInput={(props , index) => <input 
                        {...props}
                        id={`otp-${index}`}
                        name={`otp-${verificationField.name}`}
                        className='rounded-xl bg-[#eee] mx-auto'
                    />}
                    inputStyle={{
                        width: "65px",
                        height: "70px"
                    }}
                />
            </div>
            <ErrorMessage name={verificationField.name} className='text-red-600' component={"span"}/>
        </Fragment>
    )
}

export {VerificationField}