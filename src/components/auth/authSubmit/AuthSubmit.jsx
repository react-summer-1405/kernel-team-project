import { CheckField } from "./checkField/checkField"
import { NormalField } from "./normalField/NormalField"
import { Form, Formik } from "formik"



const AuthSubmit = ({authProps}) => {

    const {
        firstField = undefined , 
        secondField = undefined ,
        thirdField = undefined ,  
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