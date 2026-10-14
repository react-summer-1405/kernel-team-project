import { LandingAboutSiteInfo } from "./aboutUs/LandingAboutSiteInfo"
import { LandingNewCoursesRoute } from "./newCourses/LandingNewCoursesRoute"
import { LandingStudentPanel } from "./studentPanel/LandingStudentPanel"

const SiteInfo = () => {
    return (
        <div className="w-[90%] h-fit mx-auto flex flex-wrap justify-center items-center gap-5" dir="rtl">

            {/* student panel */}
            <LandingStudentPanel />

            {/* new courses */}
            <LandingNewCoursesRoute />

            {/* about us */}
            <LandingAboutSiteInfo />
        </div>
    )
}

export {SiteInfo}