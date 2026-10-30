import { useRef } from "react"
import { Outlet } from "react-router-dom"
import { Header } from "./layout/header/Header"
import { Footer } from "./layout/footer/Footer"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const LandingLayout = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    clearProps: "transform",
    });
}, { scope: layoutRef });

    return (

        <div ref={layoutRef} className="relative overflow-x-clip">

            {/* header */}
            <Header />

            {/* content */}
            <Outlet />

            {/* footer */}
            <Footer />
        </div>
    )
}

export {LandingLayout}