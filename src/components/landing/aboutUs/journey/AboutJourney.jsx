import { AboutJourneyPack } from "./journeyPack/AboutJourneyPack"
import proIcon from "../../../../assets/icons/aboutUs/SVG9.svg"
import vidIcon from "../../../../assets/icons/aboutUs/SVG7.svg"
import licenseIcon from "../../../../assets/icons/aboutUs/SVG(3).svg"
import mailIcon from "../../../../assets/icons/aboutUs/SVG(2).svg"

const AboutJourney = () => {
    return (
        <div className="mt-30 py-10 bg-(--color-primary-hard2) dark:bg-(--color-primary-hard) transition-colors text-white">
            <div className="flex flex-col items-center gap-4 text-center" dir="rtl">
                <h1 className="text-4xl font-bold">
                    چگونه سفر را شروع می کنیم
                </h1>
                <span className="text-(--color-Footer)">
                    سفر یادگیری خود را از همین امروز آغاز کنید و هر روز به دانش و تجربه‌های خود بیفزایید!
                </span>
            </div>

            <div 
                dir="rtl"
                className={`
                    w-full h-max my-12 
                    flex flex-row
                    flex-wrap gap-8 
                    justify-center items-center
                `}
            >
                <AboutJourneyPack 
                    icon={proIcon} 
                    title={"با کارشناسان بیاموزید"} 
                    desc={"با کارشناسان بیاموزید و از تجربیات آنها بهره‌مند شوید."} 
                />

                <AboutJourneyPack 
                    icon={vidIcon} 
                    title={"هر چیزی یاد بگیر"} 
                    desc={"هر چیزی یاد بگیرید و افق‌های جدیدی را به روی خودتان باز کنید."} 
                />

                <AboutJourneyPack 
                    icon={licenseIcon} 
                    title={"دریافت گواهی آنلاین"} 
                    desc={"گواهی آنلاین دریافت کنید و مدارک معتبر مهارت‌های خود را تکمیل کنید."} 
                />

                <AboutJourneyPack 
                    icon={mailIcon} 
                    title={"بازاریابی ایمیلی"} 
                    desc={"بازاریابی ایمیلی ابزاری موثر برای ارتباط با مشتریان و افزایش فروش است."} 
                />
            </div>
        </div>
    )
}

export {AboutJourney}