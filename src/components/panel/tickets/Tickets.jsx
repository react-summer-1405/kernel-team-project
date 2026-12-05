import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter"
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox"
import { ListsPagination } from "../../common/pagination/ListsPagination"
import { ticketGrid } from "../common/listGrid/listGrid"
import { TicketRow } from "./TicketRow"
import { TicketModal } from "./TicketModal"
import { TicketReviewModal } from "./TicketReviewModal"
import { getMyTicketsUser } from "../../../services/api/get-data/GetTicket"
import { Loading } from "../../common/loading/Loading"

const Tickets = () => {

    const { t, i18n } = useTranslation()

    const { data, isPending, isError } = useQuery({
        queryKey: ["tickets"],
        queryFn: () => getMyTicketsUser(),
    })

    const [searchValue, setSearchValue] = useState("")

    const ticketsList = (data ?? []).filter((item) => item.title?.toLowerCase().includes(searchValue.toLowerCase()))

    const perPage = 5
    const [pageNumber, setPageNumber] = useState(0)

    const pageCount = Math.ceil(ticketsList.length / perPage)
    const currentTickets = ticketsList.slice(pageNumber * perPage, (pageNumber + 1) * perPage)

    const handlePageClick = (event) => {
        setPageNumber(event.selected)
    }

    const handleSearchValue = (value) => {
        setSearchValue(value)
        setPageNumber(0)
    }

    const [showAddModal, setShowAddModal] = useState(false)
    const [reviewTicketId, setReviewTicketId] = useState(null)

    return (
        <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5" dir={i18n.dir()}>

            <div className="my-tickets w-full lg:p-4">

                <PanelFilterBox title={t("panelTickets.card.text1")}>
                    <div className="w-full lg:w-80">
                        <PanelSearchFilter label={t("panelTickets.search.text1")} handleSearchValue={handleSearchValue} />
                    </div>
                </PanelFilterBox>

                <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

                    <div className="flex justify-end mb-3 lg:mb-4">
                        <button
                            type="button"
                            onClick={() => setShowAddModal(true)}
                            className="h-10 px-5 rounded-full bg-(--color-primary) text-white text-sm cursor-pointer"
                        >
                            {t("panelTickets.card.text4")}
                        </button>
                    </div>

                    <div
                        className={`
                            hidden
                            w-full h-13
                            bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                            rounded-2xl
                            ${ticketGrid}
                        `}
                    >
                        <div>{t("panelTickets.thead.text1")}</div>
                        <div>{t("panelTickets.thead.text2")}</div>
                        <div>{t("panelTickets.thead.text3")}</div>
                        <div>{t("panelTickets.thead.text4")}</div>
                        <div></div>
                    </div>

                    <div className="my-tickets-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
                        {isPending ? (
                            <Loading />
                        ) : isError ? (
                            <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">{t("panelTickets.textError")}</p>
                        ) : currentTickets.length === 0 ? (
                            <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">{t("panelTickets.textNotFound")}</p>
                        ) : (
                            currentTickets.map((item) => (
                                <TicketRow key={item.id} ticket={item} handleReview={setReviewTicketId} />
                            ))
                        )}
                    </div>

                    <div className="flex justify-center">
                        <ListsPagination key={searchValue} pageCount={pageCount} handlePageClick={handlePageClick} />
                    </div>
                </div>
            </div>

            {showAddModal && (
                <TicketModal handleClose={() => setShowAddModal(false)} />
            )}

            {reviewTicketId && (
                <TicketReviewModal
                    ticketId={reviewTicketId}
                    handleClose={() => setReviewTicketId(null)}
                />
            )}
        </div>
    )
}

export { Tickets }