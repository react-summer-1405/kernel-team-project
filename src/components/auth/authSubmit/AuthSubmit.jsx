import { ErrorMessage , Form, Formik } from "formik"
import { Fragment } from "react"
import { AuthFields } from "./authFields/AuthFields"
import eyeLight from "../../../assets/icons/auth/view-stroke-rounded 1.svg"
import { ThirdField } from "./thirdField/ThirdField"
import { VerificationField } from "./VerificationField/VerificationField"

const AuthSubmit = ({authProps}) => {

    const {
        firstField = undefined , 
        secondField = undefined ,
        thirdField = undefined ,  
        verificationField = undefined ,
        canILook1 = undefined , 
        setCanILook1 , 
        canILook2 = undefined , 
        setCanILook2 ,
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
                {/* first field */}
                {firstField && <Fragment>
                    <div className="w-full h-[14%] relative my-[2%]">

                        <AuthFields field={firstField}/>

                        {canILook1 != undefined && <img 
                            onClick={() => setCanILook1(!canILook1)} 
                            src={eyeLight}
                            className='w-[5%] absolute left-[3%] top-[57%] cursor-pointer'
                        />}
                    </div>
                    <ErrorMessage name={firstField.name} className='text-red-600' component={"span"}/>
                </Fragment>}

                {/* second field */}
                {secondField && <Fragment>
                    <div className="w-full h-fit relative my-[4%]">

                        <AuthFields field={secondField}/>

                        {canILook2 != undefined && <img 
                            onClick={() => setCanILook2(!canILook2)} 
                            src={eyeLight}
                            className='w-[5%] absolute left-[3%] top-[57%] cursor-pointer'
                        />}
                    </div>
                    <ErrorMessage name={secondField.name} className='text-red-600' component={"span"}/>
                </Fragment>}

                {/* verification field */}
                {verificationField && <VerificationField verificationField={verificationField}/>}

                {/* third field */}
                {thirdField && <ThirdField thirdField={thirdField}/>}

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
            </Form>
        </Formik>
    )
}

export {AuthSubmit}