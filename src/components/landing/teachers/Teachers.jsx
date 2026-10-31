import { TeachersHeader } from "./header/TeachersHeader"
import { TeachersContent } from "./content/TeachersContent"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";


const Teachers = () => {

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
        <div ref={layoutRef}>

            {/* header */}
            <TeachersHeader />

            {/* content */}
            <TeachersContent />
        </div>
    )
}

export {Teachers}