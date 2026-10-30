import { CheckField } from "./checkField/checkField"
import { NormalField } from "./normalField/NormalField"
import { Form, Formik } from "formik"
import { VerificationField } from "./verificationField/VerificationField"


const AuthSubmit = ({authProps}) => {

    const {
        firstField = undefined , 
        secondField = undefined ,
        thirdField = undefined ,
        codeField = undefined,  
        canILook1 = undefined , 
        setCanILook1 , 
        canILook2 = undefined , 
        setCanILook2 ,
        initialValue , 
        validationSchema , 
        buttonText,
        onSubmit,
        isPending,
    } = authProps

    return (
        <Formik
            initialValues={initialValue}
            onSubmit={ (value) => {
                console.log(value)
                onSubmit?.(value)
            }}
            validationSchema={validationSchema}
        >
            <Form>
                {/* code field */}
                {codeField && <VerificationField verificationField={codeField}/>}
                {/* first field */}
                {firstField && <NormalField canILook={canILook1} setCanILook={setCanILook1} fieldDetails={firstField}/>}

                {/* second field */}
                {secondField && <NormalField canILook={canILook2} setCanILook={setCanILook2} fieldDetails={secondField}/>}

                {/* third field */}
                {thirdField && <CheckField />}

                <button 
                    type="submit"
                    disabled={isPending}
                    className="
                        w-full h-12 md:h-[14%] bg-[#3772FF] hover:bg-[#0651ff] 
                        font-bold text-sm md:text-base md:py-[2.5%] mt-6 md:mt-[5%] rounded-4xl cursor-pointer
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
            </Form>
        </Formik>
    )
}

export {AuthSubmit}