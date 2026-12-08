import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getMyRegistrations } from "../../../services/api/get-data/GetEvents";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { myEventsGrid } from "../common/listGrid/listGrid";
import { PanelMyEventsRow } from "./PanelMyEventsRow";
import { Loading } from "../../common/loading/Loading";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";

const MyEvents = () => {
  const { t, i18n } = useTranslation();

  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const { data, isPending, isError } = useQuery({
    queryFn: () => getMyRegistrations(userInfo?.id),
    queryKey: ["myRegisters", userInfo?.id],
    enabled: !!userInfo?.id,
  });

  const [searchValue, setSearchValue] = useState("");

  const eventsList = (data ?? [])
    .map((item) => item.data)
    .filter(Boolean)
    .sort((a, b) => new Date(b.beginDate) - new Date(a.beginDate))
    .filter((event) =>
      event.title?.toLowerCase().includes(searchValue.toLowerCase()),
    );

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const pageCount = Math.ceil(eventsList.length / perPage);
  const currentEvents = eventsList.slice(
    pageNumber * perPage,
    (pageNumber + 1) * perPage,
  );

  const handlePageClick = (event) => {
    setPageNumber(event.selected);
  };

  const handleSearchValue = (value) => {
    setSearchValue(value);
    setPageNumber(0);
  };

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutEventsPage:
          "The My Events page allows users to view and manage the events they have registered for. Users can: View a list of events they have registered for. Check the admin's approval status for each registration. Open an event's detail page.nRemove an event from their registered events list. Use the available page data to answer questions about the user's event registrations. Do not assume a registration has been approved unless its status indicates that.",
        myEventsList: data?.map((event) => ({
          id: event.id,
          title: event.title,
          description: event.description,
          image: event.image,
          type: event.typeName,
          instructor: event.instructorName,
          date: event.beginDate,
          capacity: event.capacity,
          price: event.cost,
          isPublished: event.isPublished,
          address: event.address,
          meetingLink: event.meetingLink,
        })),
      }),
    );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch, data]);

  return (
    <div
      className="w-full h-fit py-4 mt-5 flex flex-col gap-5"
      dir={i18n.dir()}
    >
      <div className="my-events w-full lg:p-4">
        <PanelFilterBox title={t("PanelMyEvents.textTop")}>
          <div className="my-events-search w-full lg:w-80">
            <PanelSearchFilter
              label={t("PanelMyEvents.top.text1")}
              handleSearchValue={handleSearchValue}
            />
          </div>
        </PanelFilterBox>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">
          <div
            className={`
                            hidden
                            w-full h-13
                            bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                            rounded-2xl
                            ${myEventsGrid}
                        `}
          >
            <div>{t("PanelMyEvents.content.text1")}</div>
            <div>{t("PanelMyEvents.content.text2")}</div>
            <div>{t("PanelMyEvents.content.text3")}</div>
            <div>{t("PanelMyEvents.content.text4")}</div>
            <div>{t("PanelMyEvents.content.text5")}</div>
            <div></div>
          </div>

          <div className="my-events-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("PanelMyEvents.loadingError.text1")}
              </p>
            ) : currentEvents.length === 0 ? (
              <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
                {t("PanelMyEvents.empty")}
              </p>
            ) : (
              currentEvents.map((event) => (
                <PanelMyEventsRow key={event.id} event={event} />
              ))
            )}
          </div>

          <div className="my-events-pagination flex justify-center">
            <ListsPagination
              key={searchValue}
              pageCount={pageCount}
              handlePageClick={handlePageClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export { MyEvents };
