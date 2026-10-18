import ReactPaginateModule from "react-paginate" 

const ReactPaginate = ReactPaginateModule.default ?? ReactPaginateModule
const ListsPagination=({ pageCount , handlePageClick })=>{

    // console.log(ReactPaginate)
    return(
        <>
            <div>
                <ReactPaginate
                    breakLabel="..."
                    nextLabel=">"
                    previousLabel="<"
                    onPageChange={handlePageClick}
                    pageRangeDisplayed={3}
                    pageCount={pageCount}
                    renderOnZeroPageCount={null}
                    containerClassName="flex justify-center items-center my-10 mx-5 w-fit"
                    pageClassName="flex bg-(--color-background2) hover:text-(--color-primary) justify-center items-center w-10 h-12"
                    activeClassName="bg-(--color-primary) block text-white rounded-lg"
                    nextClassName="flex bg-(--color-background2) hover:text-(--color-primary) text-xl justify-center rounded-l-lg items-center w-10 h-12"
                    previousClassName="flex bg-(--color-background2) text-xl hover:text-(--color-primary) justify-center rounded-r-lg items-center w-10 h-12"
                />
            </div>
        </>
    )
}

export {ListsPagination}