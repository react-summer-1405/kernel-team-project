import { Fragment } from "react"
import { HomeHeader } from "./header/HomeHeader"
import { SiteInfo } from "./siteInfo/SiteInfo"
import { HomeBillboard } from "./billboard/HomeBillboard"
import { HomeMastersList } from "./masters/HomeMastersList"
import { HomeCoursesList } from "./courses/HomeCoursesList"

const Home = () => {
    return (
        <Fragment>

            {/* header */}
            <HomeHeader />

            {/* site info */}
            <SiteInfo />

            {/* billboard */}
            <HomeBillboard />

            {/* courses */}
            <HomeCoursesList />

            {/* masters */}
            <HomeMastersList />

            {/* news */}
        </Fragment>
    )
}

export {Home}