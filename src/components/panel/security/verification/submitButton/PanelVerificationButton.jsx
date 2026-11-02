import { useFormikContext } from "formik"

const PanelVerificationButton = ({ isPending }) => {

    const {values} = useFormikContext()

    return (
        <button 
            disabled={!values.twoStepAuth || isPending}
            className={`
                py-2 px-4 rounded-4xl mt-6
                ${values.twoStepAuth ? "bg-(--color-primary) hover:bg-(--color-primary2) cursor-pointer" : "bg-(--color-primary-soft)" } 
                text-white transition-colors
            `}
            type="submit"
        >
            ذخیره تنظیمات امینی
        </button>
    )
}

export {PanelVerificationButton}