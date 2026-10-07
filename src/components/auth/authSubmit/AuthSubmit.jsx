import { ErrorMessage, Form, Formik } from "formik"
import { Fragment } from "react"
import { AuthFields } from "./authFields/AuthFields"
import eyeLight from "../../../assets/icons/auth/view-stroke-rounded 1.svg"
import forgetPassIcon from "../../../assets/icons/auth/security-password-stroke-rounded 1.svg"
import { Link } from "react-router-dom"

const AuthSubmit = (props) => {

    const {
        firstField = undefined , 
        secondField = undefined , 
        canILook1 = undefined , 
        setCanILook1 , 
        canILook2 = undefined , 
        setCanILook2 ,
        initialValue , 
        validationSchema , 
        rememberMe = false , 
        buttonText,
    } = props.authProps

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

                {rememberMe && <div className='flex items-center my-[2%]'>
                    <input type="checkbox" id='rememberMe' name='rememberMe' className="w-5 h-5"/>
                    <label className='text-sm font-bold text-[#272727] p-[1%]'>
                        مرا به خاطر بسپار
                    </label>

                    <Link
                        to={"/auth/forgetPassword"}
                        className='
                            flex justify-center items-center gap-2 
                            mr-auto px-[3%] py-[1.5%] bg-[#3772FF3B] hover:bg-[#0b44c852]
                            rounded-3xl cursor-pointer transition-all
                        '
                    >
                        <img src={forgetPassIcon} alt="" />
                        <span className="text-sm md:text-md text-[#3772FF] mr-auto font-bold text-center">
                            فراموشی رمزعبور
                        </span>
                    </Link>
                </div>}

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