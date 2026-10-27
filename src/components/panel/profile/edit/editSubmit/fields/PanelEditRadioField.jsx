import { Field } from "formik"

const PanelEditRadioField = ({ label , fieldName}) => {

    return (
        <div className="flex flex-col gap-1 w-full md:w-fit">
            <label className=""> {label} </label>

            <div className="flex items-center gap-8 md:gap-15 h-12">
                <div className="flex items-center gap-1">
                    <label htmlFor="userGender1" className="">
                        مرد
                    </label>
                    <Field 
                        type="radio"
                        name={fieldName}
                        id="userGender1"
                        value="male"
                    />
                </div>
                <div className="flex items-center gap-1">
                    <label htmlFor="userGender2" className="">
                        زن
                    </label>
                    <Field 
                        type="radio"
                        name={fieldName}
                        id="userGender2"
                        value="female"
                    />
                </div>

                <p className="text-(--color-primary)"> انتخاب کنید </p>
            </div>
        </div>
        // <div>
        //     <input 
        //         type="radio" 
        //         name="courseSort" 
        //         id={id}
        //         value={value} 
        //         className="hidden peer"
        //         checked={selected === value}
        //         onChange={(e) => setSelected(e.target.value)}
        //     />
        //     <label 
        //         htmlFor={id}
        //         className="
        //             px-3 py-1 transition-colors
        //             border peer-checked:border-none border-(--color-Footer) rounded-4xl 
        //             text-[15px] peer-checked:bg-(--color-primary) peer-checked:text-white
        //         "
        //     >
        //         {label}
        //     </label>
        // </div>
    )
}

export {PanelEditRadioField}