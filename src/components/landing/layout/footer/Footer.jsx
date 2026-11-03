import { FooterDescription } from "./description/FooterDescription"
import { FooterLogoAndSocial } from "./logoAndSocial/FooterLogoAndSocial"
import { FooterNavigating } from "./navigating/FooterNavigating"

const Footer = () => {

    const pagesGuideProps = {
        title:"صفحات",
        firstLinkTitle:"خانه",
        firstLinkTo:"/",
        secondLinkTitle:"دوره ها ",
        secondLinkTo:"/courses",
        thirdLinkTitle:"اخبار و مقالات ",
        thirdLinkTo:"/news",
    }

    const aboutUsGuideProps = {
        title:"ما",
        firstLinkTitle:"اساتید",
        firstLinkTo:"/teachers",
        secondLinkTitle:"درباره ما",
        secondLinkTo:"/aboutUs",
        thirdLinkTitle:"ارتباط باما",
        thirdLinkTo:"/contactUs",
    }

    return (
        <div className="w-[90%] h-fit ml-[3%] my-15 pb-18 pt-10 bg-[#f4f4f4] dark:bg-gray-800 rounded-4xl" dir="rtl">
            <div className="w-[94%] h-fit mr-[1%] pb-8 border-b-2 border-[#e4e4e4] flex flex-wrap justify-between gap-2">

                {/* logo and social media */}
                <FooterLogoAndSocial />

                {/* description */}
                <FooterDescription />

                {/* pages guide */}
                <FooterNavigating guideProps={pagesGuideProps}/>

                {/* about us guide */}
                <FooterNavigating guideProps={aboutUsGuideProps}/>

                {/* symbol */}
                <div 
                    className="
                        w-30 h-30 flex items-center 
                        text-lg font-semibold text-center 
                        bg-[#D9D9D9] dark:bg-gray-400 
                        order-2 md:order-5
                    "
                >
                    نماد اعتماد الکترونیک
                </div>
            </div>
        </div>
    )
}

export {Footer}