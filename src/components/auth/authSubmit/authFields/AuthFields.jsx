import { Field } from "formik"
import { Fragment } from "react"

const AuthFields = ({field}) => {

    return (
        <Fragment>
            <label className="text-sm md:text-lg font-bold md:font-normal"> {field.label} </label>
            <Field
                type={field.type}
                id={field.name}
                name={field.name}
                placeholder={field.holder}
                className="
                    w-full h-11 md:h-13 rounded-xl md:rounded-2xl bg-(--color-squareFooter) mt-[2%]
                    px-[4%] py-[3%] text-xs md:text-sm outline-none indent-9
                    focus:border-[#5751E1] p-[2%] leading-normal shadow
                "
                style= {{
                    backgroundImage: `url("${field.icon}")`,
                    backgroundSize: "18px",
                    backgroundPosition: "96.5% center",
                    backgroundRepeat: "no-repeat"
                }}
            />
        </Fragment>
    )
}

export {AuthFields}