import { Fragment } from "react"
import { NewsContent } from "./content/NewsContent"
import { NewsHeader } from "./header/NewsHeader"

const News = () => {
    return (
        <Fragment>

            {/* header */}
            <NewsHeader />

            {/* content */}
            <NewsContent />
        </Fragment>
    )
}

export {News}