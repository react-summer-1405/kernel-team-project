import { Fragment } from "react"
import { HomeHeader } from "./header/HomeHeader"
import { SiteInfo } from "./siteInfo/SiteInfo"
import { HomeBillboard } from "./billboard/HomeBillboard"
import { HomeMastersList } from "./masters/HomeMastersList"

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


            {/* masters */}
            <HomeMastersList />

            {/* news */}
        </Fragment>
    )
}

export {Home}