import gsap from "gsap";
import { MarqueeContent } from "./billboardContent/MarqueeContent";
import { useEffect } from "react";

const HomeBillboard = () => {

    const init = () => {
        const marquee = document.getElementById('marquee-container')
        if (!marquee){
            return;      
        }
        const marqueeContent = document.getElementById('marquee-content');
        if (!marqueeContent){
            return;      
        }
        const marqueeContentClone = marqueeContent.cloneNode(true);
        marquee.append(marqueeContentClone);

        const width = parseInt( window.getComputedStyle(marqueeContent).getPropertyValue("width"),10
        );

        // const gap = parseInt(
        //     getComputedStyle(marqueeContent).getPropertyValue("column-gap"),10
        // );

        // const translate = -1*(width)

        gsap.fromTo(
            marquee.children,
            { x:0 },
            { 
                x:-1*width,
                duration: 20,
                ease: "none",
                repeat: -1
            }
        )
    }

    useEffect(() => {
        init()
    }, [])

    return (
        <section className="relative mx-auto my-[5%] w-full -rotate-3 overflow-hidden bg-[#3772FF]">

            <div 
                id="marquee-container" 
                className="
                    w-max mx-auto
                    flex flex-nowrap items-center justify-center 
                    overflow-hidden text-white
                "
            >
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
            </div>
        </section>
    )
}

export {HomeBillboard}