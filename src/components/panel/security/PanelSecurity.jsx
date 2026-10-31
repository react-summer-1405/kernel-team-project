import { useRef } from "react";
import { PanelChangePass } from "./changePass/PanelChangePass"
import { PanelActiveVerification } from "./verification/PanelActiveVerification"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const PanelSecurity = () => {
    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });
    return (
        <div ref={layoutRef} className="w-full h-fit p-10 bg-white dark:bg-gray-800 rounded-2xl my-5 shadow-lg overflow-hidden flex flex-col gap-10">
            
            {/* change pass */}
            <PanelChangePass />

            {/* two step verification */}
            <PanelActiveVerification />
        </div>
    )
}

export {PanelSecurity}