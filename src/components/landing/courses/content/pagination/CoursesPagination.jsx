import { Fragment } from "react"
import { ListsPagination } from "../../../../common/pagination/ListsPagination"
import { useDispatch, useSelector } from "react-redux"
import { setPageNumber } from "../../../../../hooks/redux/PaginationSlice"

const CoursesPagination = () => {

    const dispatch = useDispatch()

    const totalPages = useSelector(
        (state) => state.pagination.totalPages
    )

    const handlePageClick = (event) => {
        dispatch(setPageNumber(event.selected + 1))
        console.log(totalPages) 

        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    };

    return (
        <Fragment>
            {totalPages !== 0 && <div>
                <ListsPagination
                    handlePageClick={handlePageClick}
                    pageCount={totalPages}
                />
            </div>}
        </Fragment>
    )
}

export {CoursesPagination}