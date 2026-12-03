import { Fragment, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardTitle,
  Col,
  Input,
  Label,
  Pagination,
  PaginationItem,
  PaginationLink,
  Spinner,
  Table,
  UncontrolledTooltip,
} from "reactstrap";
import { CheckSquare, Eye, PlusCircle } from "react-feather";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getMyTicketsUser } from "../../../services/api/get-data/GetTicket";
import { patchCloseTicketUser } from "../../../services/api/patch-data/PatchTickets";

import "../../../assets/Styles/course-comments.scss";
import "../../../assets/bootstrap-scoped.css";
import { TicketModal } from "./TicketModal";
import { TicketReviewModal } from "./TicketReviewModal";
import { useTranslation } from "react-i18next";

const PAGE_SIZES = [10, 20, 50];

const Tickets = () => {

  const { t, i18n } = useTranslation()

  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [modalTarget, setModalTarget] = useState(null);
  const [reviewTarget, setReviewTarget] = useState(null);
  const [value, setValue] = useState("");
  const [ticketId, setTicketId] = useState("");

  const navigate = useNavigate();

  const params = {
    perPage: pageSize,
  };

  const {
    data = [],
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["tickets", params],
    queryFn: () => getMyTicketsUser(params),
    retry: false,
  });

  const pageCount = Math.max(1, Math.ceil(data?.length / pageSize));
  const current = Math.min(page, pageCount);
  const rows = data
    .slice((current - 1) * pageSize, current * pageSize)
    .filter((item) => item.title.toLowerCase().includes(value.toLowerCase()));

  const handleFilter = (val) => {
    setValue(val);
  };

  const queryClient = useQueryClient();

  const closeTicket = useMutation({
    mutationFn: patchCloseTicketUser,
    onSuccess: () => {
      ((queryClient.invalidateQueries({
        queryKey: ["tickets"],
      }),
      toast.success(t("panelTickets.toast.success"))),
        setTicketId(""));
    },
    onError: (error) => {
      (toast.error(error.message), setTicketId(""));
    },
  });

  const ActiveDeActiveTickets = (row) => {
    return row?.isDone ? (
      <Badge
        color={row.supporterId ? "light-danger" : "light-success"}
        style={{ backgroundColor: "#ef4444" }}
        pill
      >
        {t("panelTickets.button.textClose1")}
      </Badge>
    ) : (
      <Badge
        color={row.supporterId ? "#3b82f6" : "#f59e0b"}
        style={{ backgroundColor: row.supporterId ? "#3b82f6" : "#f59e0b" }}
        pill
      >
        {row.supporterId ? t("panelTickets.supporterId.text1") : t("panelTickets.supporterId.text2")}
      </Badge>
    );
  };

  const renderBody = () => {
    if (isPending) {
      return (
        <tr>
          <td colSpan={5} className="text-center py-4">
            <Spinner color="primary" />
          </td>
        </tr>
      );
    }

    if (isError) {
      return (
        <tr>
          <td colSpan={5} className="py-2">
            <Alert color="danger" className="mb-0">
              <div className="alert-body d-flex justify-content-between align-items-center" dir={i18n.dir()}>
                <span>{error?.message}</span>
                <Button
                  size="sm"
                  color="danger"
                  outline
                  disabled={isFetching}
                  onClick={refetch}
                >
                  {t("panelTickets.button.textTry")}
                </Button>
              </div>
            </Alert>
          </td>
        </tr>
      );
    }

    if (data?.length === 0) {
      return (
        <tr>
          <td colSpan={5} className="text-center text-muted py-4">
            {t("panelTickets.textNotFound")}
          </td>
        </tr>
      );
    }

    return rows?.map((c) => (
      <Fragment key={c.id}>
        <tr>
          <td className="fw-bold">{c.title}</td>
          <td className="fw-bold">
            {c.supporterId ?? t("panelTickets.supporterId.text3")}
          </td>
          <td className="text-muted">{ActiveDeActiveTickets(c)}</td>
          <td className="fw-bold">
            {new Date(c.updateDate).toLocaleDateString("fa-IR-u-nu-latn", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </td>
          <td>
            <div className="course-comments__actions">
              <>
                <button
                  type="button"
                  id={`detail-${c.id}`}
                  aria-label={t("panelTickets.textButton")}
                  onClick={() => {
                    navigate(`/panel/tickets/${c.id}`);
                  }}
                >
                  <Eye size={16} />
                </button>
                <span className="course-comments__slot" aria-hidden="true" />
              </>

              <UncontrolledTooltip target={`detail-${c.id}`}>
                {t("panelTickets.textButton1")}
              </UncontrolledTooltip>

              <Fragment>
                <>
                  <button
                    disabled={closeTicket.isPending}
                    type="button"
                    id={`close-${c.id}`}
                    aria-label={c.isDone ? t("panelTickets.button.text") : t("panelTickets.button.textClose2")}
                    onClick={() => {
                      if (c.isDone) {
                        setReviewTarget("open");
                        setTicketId(c.id);
                      } else {
                        closeTicket.mutate(c.id);
                        setTicketId(c.id);
                      }
                    }}
                  >
                    {closeTicket.isPending && c.id == ticketId ? (
                      <Spinner size={12} />
                    ) : c.isDone ? (
                      <PlusCircle size={16} />
                    ) : (
                      <CheckSquare size={16} />
                    )}
                  </button>
                  <span className="course-comments__slot" aria-hidden="true" />
                </>

                <UncontrolledTooltip target={`close-${c.id}`}>
                  {c.isDone ? t("panelTickets.button.textAdd") : t("panelTickets.button.textClose2")}
                </UncontrolledTooltip>
              </Fragment>
            </div>
          </td>
        </tr>
      </Fragment>
    ));
  };

  return (
    <div className="bootstrap-scope">
      <Card className="course-comments my-tickets-list-page" style={{ marginBlock: "30px" }}>
        <CardTitle className="m-2 font-large-1" tag="h1">
          {t("panelTickets.card.text1")}
        </CardTitle>
        <div className="course-comments__toolbar">
          <div className="course-comments__size">
            <Label for="comments-size" className="mb-0 fw-bold">
              {t("panelTickets.card.text2")}
            </Label>
            <Input
              id="comments-size"
              type="select"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
            >
              {PAGE_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Input>

            <Col
              lg="8"
              className="actions-right d-flex align-items-center justify-content-lg-end flex-lg-nowrap flex-wrap mt-lg-0 mt-1 pe-lg-1 p-0"
            >
              <div className="d-flex align-items-center">
                <label htmlFor="search-invoice">{t("panelTickets.search.text1")}</label>
                <Input
                  id="search-invoice"
                  className="ms-50 me-2 w-100"
                  type="text"
                  value={value}
                  onChange={(e) => handleFilter(e.target.value)}
                  placeholder={t("panelTickets.search.text2")}
                />
              </div>
            </Col>
          </div>

          <Button
            className="add-ticket-btn"
            onClick={() => {
              setModalTarget("open");
            }}
            color="primary"
          >
            {" "}
            {t("panelTickets.card.text4")}{" "}
          </Button>
        </div>

        <div
          className="course-comments__table-wrap"
          style={{ opacity: isFetching && !isPending ? 0.6 : 1 }}
        >
          <Table
            hover
            responsive={false}
            className="course-comments__table mb-0 my-tickets-list-and-details"
          >
            <thead>
              <tr>
                <th>{t("panelTickets.thead.text1")}</th>
                <th>{t("panelTickets.thead.text2")}</th>
                <th>{t("panelTickets.thead.text3")}</th>
                <th>{t("panelTickets.thead.text4")}</th>
                <th className="text-center mx-auto" style={{ width: "200px" }}>
                  {t("panelTickets.thead.text5")}
                </th>
              </tr>
            </thead>
            <tbody>{renderBody()}</tbody>
          </Table>
        </div>

        <div className="course-comments__footer">
          <small className="text-muted">{data?.length} {t("panelTickets.textSmall")}</small>
          <Pagination className="mb-0">
            <PaginationItem disabled={current === 1}>
              <PaginationLink
                previous
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage(current - 1);
                }}
              />
            </PaginationItem>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <PaginationItem key={n} active={n === current}>
                <PaginationLink
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(n);
                  }}
                >
                  {n}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem disabled={current === pageCount}>
              <PaginationLink
                next
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage(current + 1);
                }}
              />
            </PaginationItem>
          </Pagination>
        </div>

        <TicketModal
          isOpen={!!modalTarget}
          toggle={() => setModalTarget(null)}
          loading={isPending}
        />

        <TicketReviewModal
          isOpen={!!reviewTarget}
          toggle={() => setReviewTarget(null)}
          loading={isPending}
          ticketId={ticketId} 
          setTicketId={setTicketId}
        />
      </Card>
    </div>
  );
};

export { Tickets };
