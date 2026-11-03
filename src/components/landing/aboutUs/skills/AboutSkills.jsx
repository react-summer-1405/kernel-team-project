import teacherIcon from "../../../../assets/icons/aboutUs/SVG.svg"
import courseIcon from "../../../../assets/icons/aboutUs/SVG(1).svg"
import licenseIcon from "../../../../assets/icons/aboutUs/Vector.svg"
import { AboutSkillPackage } from "./skillPack/AboutSkillPackage"

const AboutSkills = () => {
    return (
        <div className="my-30 ">
            <div className="flex flex-col items-center gap-4 text-center">
                <h1 className="text-4xl font-bold">
                    آنچه ما ارائه می دهیم
                </h1>
                <span className="text-(--color-body)">
                    یادگیری مهارت های جدید در زمان و جایی که تو دوست داری
                </span>
            </div>

            <div 
                dir="rtl"
                className={`
                    w-full h-max my-12 
                    flex flex-row
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                <AboutSkillPackage 
                    icon={teacherIcon} 
                    title="معلمان متخصص" 
                    desc="معلمان متخصص با دانش و تجربه خود، راهنمایی‌های موثری برای دانش‌آموزان ارائه می‌دهند." 
                    bgcolor="--color-primary"
                />

                <AboutSkillPackage 
                    icon={courseIcon} 
                    title="دوره های موثر" 
                    desc="دوره‌های مؤثر، توانمندی‌های یادگیرندگان را به‌طرز چشم‌گیری بهبود می‌بخشند."
                    bgcolor="--color-PartCard2"
                />

                <AboutSkillPackage 
                    icon={licenseIcon} 
                    title="دریافت گواهینامه" 
                    desc="دریافت گواهینامه نشان‌دهنده توانایی و تخصص فرد در یک حوزه خاص است."
                    bgcolor="--color-done2"
                />
            </div>
        </div>
    )
}

export {AboutSkills}