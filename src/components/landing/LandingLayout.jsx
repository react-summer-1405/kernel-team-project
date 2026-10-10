import { Fragment } from "react"
import { Outlet } from "react-router-dom"
import { Header } from "./layout/header/Header"
import { Footer } from "./layout/footer/Footer"

const LandingLayout = () => {
    return (

        <Fragment>

            {/* header */}
            <Header />

            {/* content */}
            <Outlet />

            {/* footer */}
            <Footer />
        </Fragment>
    )
}

export {LandingLayout}