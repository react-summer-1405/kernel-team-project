import { useQuery } from "@tanstack/react-query"
import { getLandingReport } from "../../../services/api/get-data/LandingReport"
import { LandingAboutSiteInfo } from "./aboutUs/LandingAboutSiteInfo"
import { LandingNewCoursesRoute } from "./newCourses/LandingNewCoursesRoute"
import { LandingStudentPanel } from "./studentPanel/LandingStudentPanel"
import toast from "react-hot-toast"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"

const SiteInfo = () => {

    const { t, i18n } = useTranslation()

    const {data , isPending , isError} = useQuery({
        queryKey:["landingReport"],
        queryFn:getLandingReport,
    }) 

    useEffect(() => {
        if (isError) toast.error(t("homeSiteInfo.error")) 
    }, [isPending , isError , t])
    

    return (
        <div className="w-[90%] h-fit mx-auto flex flex-wrap justify-center items-center gap-5" dir={i18n.dir()}>

            {/* student panel */}
            <LandingStudentPanel />

            {/* new courses */}
            <LandingNewCoursesRoute />

            {/* about us */}
            <LandingAboutSiteInfo landingReport={data} isPending={isPending}/>
        </div>
    )
}

export {SiteInfo}