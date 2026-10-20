import { Fragment, useRef } from "react"
import { CoursesHeader } from "./header/CoursesHeader"
import { CoursesContent } from "./content/CoursesContent"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Courses = () => {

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
            <CoursesHeader />

            {/* content */}
            <CoursesContent />
        </div>
    )
}

export {Courses}