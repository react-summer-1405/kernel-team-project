import { Field } from "formik"

const PanelEditRadioField = ({ label , fieldName , gender , setGender}) => {

    return (
        <div className="flex flex-col gap-1 w-full md:w-fit">
            <label className=""> {label} </label>

            <div className="flex items-center gap-8 md:gap-15 h-12">
                <div className="flex items-center gap-1">
                    <label htmlFor="userGender1" className="">
                        آقا
                    </label>
                    <Field 
                        type="radio"
                        name={fieldName}
                        id="userGender1"
                        value="male"
                        checked={gender === true}
                        onChange={() => setGender(true)}
                    />
                </div>
                <div className="flex items-center gap-1">
                    <label htmlFor="userGender2" className="">
                        خانوم
                    </label>
                    <Field 
                        type="radio"
                        name={fieldName}
                        id="userGender2"
                        value="female"
                        checked={gender === false}
                        onChange={() => setGender(false)}
                    />
                </div>

                <p className="text-(--color-primary)"> انتخاب کنید </p>
            </div>
        </div>
    )
}

export {PanelEditRadioField}