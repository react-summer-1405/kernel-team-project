import { Field, useFormikContext } from 'formik'
import { Link } from 'react-router-dom'
import checkIcon from "../../../../assets/icons/auth/check-svgrepo-com.svg"
import timeIcon from "../../../../assets/icons/auth/time-quarter-pass-stroke-rounded 1.svg"
import { Fragment } from 'react'

const ThirdField = ({thirdField}) => {

    const {
        rememberMe = false,
        linkNote,
        linkTo,
        icon
    } = thirdField

    const { values } = useFormikContext()

    return (
        <div className='flex items-center my-[2%]'>
            {rememberMe ? <Fragment>
                <Field 
                    type="checkbox" 
                    id='rememberMe' 
                    name='rememberMe' 
                    className="
                        w-5 h-5 appearance-none 
                        rounded-md border border-[#ccc] bg-[#eee] 
                        checked:border-blue-600 checked:bg-blue-600
                        "
                    style={{
                        backgroundImage:values.rememberMe && `url("${checkIcon}")`,
                        backgroundSize:"cover",
                        backgroundPosition:"center"
                    }}
                    />
                <label className='text-sm font-bold text-[#272727] p-[1%]'>
                    مرا به خاطر بسپار
                </label>
            </Fragment>
            : <Fragment>
                <div
                    className='
                        flex justify-center items-center gap-2 
                        px-[3%] py-[1.5%] bg-[#3772FF3B]
                        rounded-3xl transition-all
                    '
                >
                    <img src={timeIcon} alt="" />
                    <span className="text-sm md:text-md text-[#3772FF] mr-auto font-bold text-center">
                        02:20
                    </span>
                </div>
                <div className='mr-[2%] text-[#3772FF] underline font-bold cursor-pointer'>ارسال مجدد کد</div>
            </Fragment>}

            <Link
                to={linkTo}
                className='
                    flex justify-center items-center gap-2 
                    mr-auto px-[3%] py-[1.5%] bg-[#3772FF3B] hover:bg-[#0b44c852]
                    rounded-3xl cursor-pointer transition-all
                '
            >
                <img src={icon} alt="" />
                <span className="text-sm md:text-md text-[#3772FF] mr-auto font-bold text-center">
                    {linkNote}
                </span>
            </Link>
        </div>
    )
}

export {ThirdField}