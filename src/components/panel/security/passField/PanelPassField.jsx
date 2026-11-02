import { ErrorMessage, Field } from "formik"
import { useState } from "react"
import eyeLight from "../../../../assets/icons/auth/view-stroke-rounded 1.svg"

const PanelPassField = ({fieldId , label , fieldName , holder}) => {

    const [canILook, setCanILook] = useState(false)

    return (
        <div className="flex flex-col gap-1 relative">
            <label htmlFor={fieldId} className=""> {label} </label>
            <Field 
                type={canILook ? "text" : "password"}
                name={fieldName}
                id={fieldId}
                className="h-12 w-120 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3"
                placeholder={holder}
            />
            <img 
                onClick={() => setCanILook(!canILook)} 
                src={eyeLight}
                className='w-[5%] absolute left-[3%] top-[55%] cursor-pointer'
            />
            <ErrorMessage name={fieldName} className='text-red-600' component={"span"}/>
        </div>
    )
}

export {PanelPassField}