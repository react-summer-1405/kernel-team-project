import { ErrorMessage } from "formik"
import { AuthFields } from "../authFields/AuthFields"
import { Fragment } from "react"
import eyeLight from "../../../../assets/icons/auth/view-stroke-rounded 1.svg"

const NormalField = ({canILook , setCanILook , fieldDetails}) => {

    return (
        <Fragment>
            <div className="w-full h-auto md:h-[14%] relative my-3 md:my-[2%]">

                <AuthFields field={fieldDetails}/>

                {canILook != undefined && <img 
                    onClick={() => setCanILook(!canILook)} 
                    src={eyeLight}
                    className='w-5 md:w-[5%] absolute left-3 md:left-[3%] top-[57%] cursor-pointer'
                />}
            </div>
            <ErrorMessage name={fieldDetails.name} className='block text-xs md:text-sm text-red-600' component={"span"}/>
        </Fragment>
    )
}

export {NormalField}