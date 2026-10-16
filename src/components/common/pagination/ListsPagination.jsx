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
                    containerClassName="flex justify-center items-center mt-20 mb-20 gap-x-4"
                    pageClassName="flex hover:bg-cyan-700 hover:text-white justify-center items-center border border-solid border-cyan-700 rounded-full w-10 h-10"
                    activeClassName="bg-cyan-700 block  text-white"
                    nextClassName="flex hover:bg-cyan-700 hover:text-white justify-center items-center border border-solid border-cyan-700 rounded-full w-10 h-10"
                    previousClassName="flex hover:bg-cyan-700 hover:text-white justify-center items-center border border-solid border-cyan-700 rounded-full w-10 h-10"
                />
            </div>
        </>
    )
}

export {ListsPagination}