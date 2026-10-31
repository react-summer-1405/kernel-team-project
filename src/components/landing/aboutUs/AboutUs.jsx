import { Fragment, useRef } from "react"
import { AboutUsHeader } from "./header/AboutUsHeader"
import { AboutSkills } from "./skills/AboutSkills"
import { AboutJourney } from "./journey/AboutJourney"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const AboutUs = () => {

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
        <Fragment ref={layoutRef}>

            <AboutUsHeader />

            <AboutJourney />

            <AboutSkills />
        </Fragment>
    )
}

export {AboutUs}