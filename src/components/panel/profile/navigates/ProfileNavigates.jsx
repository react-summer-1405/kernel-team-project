import { NavLink } from "react-router-dom"

const ProfileNavigates = ({navTo , note}) => {
    return (
        <div className="flex items-center w-fit h-11 rounded-4xl text-xl font-bold">

            <NavLink
                to={navTo}
                className={({ isActive , isPending}) =>
                    isPending ? "w-fit h-full flex items-center" : 
                    isActive ? "w-fit h-full border-b-5 border-(--color-primary) flex items-center text-(--color-heading) dark:text-(--text-NightMode) transition-all" : 
                    "w-fit h-full flex items-center transition-colors"
                }
            >        
                {note}
            </NavLink>
        </div>
    )
}

export {ProfileNavigates}