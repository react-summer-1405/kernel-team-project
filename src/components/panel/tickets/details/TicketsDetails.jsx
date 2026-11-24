import { Fragment } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import "../../../../assets/Styles/app-chat.scss";
import "../../../../assets/Styles/app-chat-list.scss";
import { Spinner } from "reactstrap";
import ChatLog from "./Chat";
import { getTicketDetails } from "../../../../services/api/get-data/GetTicket";
import { useTranslation } from "react-i18next";

const TicketsDetails = () => {

  const { t, i18n } = useTranslation()

  const params = useParams();
  const ticketId = params.ticketId;

  const ticketDetails = useQuery({
    queryKey: ["ticketDetails", ticketId],
    queryFn: () => getTicketDetails(ticketId),
    enabled: ticketId ? true : false,
    retry: false,
  });
  const ticketData = ticketDetails?.data;

  return (
    <Fragment>
      <div className="bootstrap-scope" dir={i18n.dir()}>
        <div className="content-wrapper">
          <div className="content-body">
            {ticketDetails.isPending ? (
              <div className="d-flex flex-column justify-content-center align-items-center h-fit ticket-text-bg">
                <Spinner
                  className="start-chat-text"
                  style={{ width: "100px", height: "100px" }}
                />
              </div>
            ) : ticketData ? (
              <ChatLog ticketData={ticketData} />
            ) : ticketDetails?.isError ? (
              ticketDetails?.error?.message
            ) : (
              <h4 className="sidebar-toggle start-chat-text">
                {t("panelTickets.text1")}
              </h4>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default TicketsDetails;
