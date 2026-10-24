import { Field, useFormikContext } from "formik"
import checkIcon from "../../../../../assets/icons/auth/check-svgrepo-com.svg"

const PanelSecurityCheckField = () => {

    const { values } = useFormikContext()

    return (
        <div className="flex items-center gap-1 mt-5">
            <label htmlFor="activeVerification" className='text-sm font-bold text-[#272727] p-[1%]'>
                مایل به ورود دو مرحله ای هستم
            </label>
            <Field 
                type="checkbox" 
                id='activeVerification' 
                name='twoStepVerification' 
                className="
                    w-5 h-5 appearance-none cursor-pointer
                    rounded-md border border-[#ccc] bg-[#eee] 
                    checked:border-blue-600 checked:bg-blue-600
                    "
                style={{
                    backgroundImage:values.twoStepVerification && `url("${checkIcon}")`,
                    backgroundSize:"cover",
                    backgroundPosition:"center"
                }}
                />
        </div>
    )
}

export {PanelSecurityCheckField}