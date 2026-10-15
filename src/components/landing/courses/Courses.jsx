import { Fragment } from "react"
import { CoursesHeader } from "./header/CoursesHeader"
import { CoursesContent } from "./content/CoursesContent"

const Courses = () => {
    return (
        <Fragment>

            {/* header */}
            <CoursesHeader />

            {/* content */}
            <CoursesContent />
        </Fragment>
    )
}

export {Courses}