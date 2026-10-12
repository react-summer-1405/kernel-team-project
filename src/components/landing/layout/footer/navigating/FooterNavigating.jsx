import { Link } from "react-router-dom"

const FooterNavigating = ({guideProps}) => {

    const {
        title,
        firstLinkTitle,
        firstLinkTo,
        secondLinkTitle,
        secondLinkTo,
        thirdLinkTitle,
        thirdLinkTo
    } = guideProps

    return (
        <div className="flex flex-col gap-4 text-lg font-semibold order-3">
            {/* title */}
            <h1 className="text-[#787878] mb-5"> {title} </h1>

            {/* first link */}
            <Link to={firstLinkTo}> {firstLinkTitle} </Link>

            {/* second link */}
            <Link to={secondLinkTo}> {secondLinkTitle} </Link>

            {/* third link */}
            <Link to={thirdLinkTo}> {thirdLinkTitle} </Link>
        </div>
    )
}

export {FooterNavigating}