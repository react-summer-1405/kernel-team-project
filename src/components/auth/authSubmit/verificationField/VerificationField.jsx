import { ErrorMessage, useFormikContext } from "formik"
import { Fragment } from "react"
import OTPInput from "react-otp-input"

const VerificationField = ({verificationField}) => {

    const {
        name,
        label
    } = verificationField

    const {values , setFieldValue} = useFormikContext()

    return (
        <Fragment>
            <label className="text-lg md:text-xl mr-auto"> {label} </label>
            <div dir="ltr" className="mt-4 md:mt-[4%]">
                <OTPInput
                    value={values[name]}
                    onChange={(value) => setFieldValue(name , value)}
                    numInputs={6}
                    renderSeparator={<span></span>}
                    containerStyle={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "8px",
                    }}
                    renderInput={(props , index) => <input 
                        {...props}
                        id={`otp-${index}`}
                        name={`otp-${name}`}
                        className='h-12 sm:h-14 md:h-[70px] rounded-xl bg-(--color-squareFooter) text-center shadow'
                    />}
                    inputStyle={{
                        width: "100%",
                        maxWidth: "65px",
                        minWidth: 0,
                    }}
                />
            </div>
            <ErrorMessage name={verificationField.name} className='block text-xs md:text-sm text-red-600' component={"span"}/>
        </Fragment>
    )
}

export {VerificationField}