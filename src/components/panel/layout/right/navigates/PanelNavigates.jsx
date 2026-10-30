import { NavLink } from "react-router-dom"

const PanelNavigates = ({navigateTo , note , icon}) => {
    return (
        <div className="flex items-center w-full h-11 rounded-4xl text-[15px]">
            
            <NavLink 
                to={navigateTo}
                className={({ isActive , isPending}) =>
                    isPending ? "w-full h-full rounded-4xl flex items-center gap-2 px-3" : 
                    isActive ? "w-full h-full rounded-4xl bg-(--color-primary) flex items-center gap-2 px-3 text-white transition-colors shadow-md" : 
                    "w-full h-full rounded-4xl flex items-center gap-2 px-3 transition-colors"
                }
            >         
                <img src={icon} className="h-[55%]"/>               
                {note}
            </NavLink>
        </div>
    )
}

export {PanelNavigates}