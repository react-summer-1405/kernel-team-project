import { Field, useFormikContext } from 'formik'
import { Link } from 'react-router-dom'
import checkIcon from "../../../../assets/icons/auth/check-svgrepo-com.svg"
import forgetPassIcon from "../../../../assets/icons/auth/security-password-stroke-rounded 1.svg"

const CheckField = () => {

    const { values } = useFormikContext()

    return (
        <div className='flex flex-wrap items-center gap-2 my-3 md:my-[2%]'>
            <Field 
                type="checkbox" 
                id='rememberMe' 
                name='rememberMe' 
                className="
                    w-5 h-5 shrink-0 appearance-none cursor-pointer
                    rounded-md border border-[#ccc] bg-(--color-squareFooter)
                    checked:border-blue-600 checked:bg-blue-600
                    "
                style={{
                    backgroundImage:values.rememberMe && `url("${checkIcon}")`,
                    backgroundSize:"cover",
                    backgroundPosition:"center"
                }}
                />
            <label htmlFor='rememberMe' className='text-xs sm:text-sm font-bold text-[#272727] cursor-pointer'>
                مرا به خاطر بسپار
            </label>

            <Link
                to={"/auth/forgetPassword"}
                className='
                    flex justify-center items-center gap-2 
                    mr-auto px-3 py-1.5 md:px-[3%] md:py-[1.5%] bg-[#3772FF3B] hover:bg-[#0b44c852]
                    rounded-3xl cursor-pointer transition-all
                '
            >
                <img src={forgetPassIcon} alt="" className="w-4 md:w-auto" />
                <span className="text-xs sm:text-sm md:text-md text-[#3772FF] mr-auto font-bold text-center">
                    {"فراموشی رمزعبور"}
                </span>
            </Link>
        </div>
    )
}

export {CheckField}