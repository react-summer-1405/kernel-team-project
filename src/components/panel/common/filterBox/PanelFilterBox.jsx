import { useState } from "react"

const PanelFilterBox = ({title, children}) => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {/* title + open button */}
            <div className="flex items-center justify-between mb-5 lg:mb-8">
                <div className="text-2xl lg:text-3xl">
                    {title}
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="lg:hidden h-9 px-5 rounded-full bg-(--color-primary) text-white text-sm cursor-pointer"
                >
                    فیلتر
                </button>
            </div>

            {/* dark overlay (mobile) */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-[55] bg-black/40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            {/* filters: bottom sheet on mobile, normal row on desktop */}
            <div
                className={`
                    ${isOpen ? "flex" : "hidden"} flex-col gap-4
                    fixed bottom-0 inset-x-0 z-[60] p-5 rounded-t-3xl bg-white dark:bg-gray-900
                    lg:static lg:z-auto lg:flex lg:flex-row lg:flex-wrap lg:items-end lg:gap-5
                    lg:p-0 lg:rounded-none lg:bg-transparent lg:dark:bg-transparent
                `}
            >
                {/* sheet header (mobile) */}
                <div className="flex items-center justify-between lg:hidden">
                    <span className="text-lg font-semibold">فیلتر</span>

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="text-red-500 text-sm cursor-pointer"
                    >
                        ✕ بستن
                    </button>
                </div>

                {children}

                {/* apply (mobile) */}
                <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="lg:hidden h-12 rounded-2xl bg-(--color-primary) text-white cursor-pointer"
                >
                    اعمال
                </button>
            </div>
        </>
    )
}

export {PanelFilterBox}