import { Fragment, useEffect, useMemo, useState } from "react";
import { CardsLoading } from "../../../../common/loading/Loading";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setTotalPages } from "../../../../../hooks/redux/PaginationSlice";
import { useTranslation } from "react-i18next";
import { EventsPackage } from "../../../../common/eventsPackage/EventsPackage";
import { getEvents } from "../../../../../services/api/get-data/GetEvents";

const EventsList = ({ coursesStyleType }) => {
  const { t } = useTranslation();

  const dispatch = useDispatch();

  const [RowsOfPage] = useState(9);

  const pageNumber = useSelector((state) => state.pagination.pageNumber);

  const eventFilter = useSelector((state) => state.courseFilter);

  const newsSort = useSelector((state) => state.courseSort?.sortType);

  const { data, isPending, isError } = useQuery({
    queryKey: ["events"],
    queryFn: getEvents,
  });

  useEffect(() => {
    if (isError) return toast.error(t("comments.genericError"));
    console.log(data, isPending, isError, eventFilter?.categoryValue);
  }, [isPending, isError, data, eventFilter, t]);

  useEffect(() => {
    dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)));
  }, [pageNumber, RowsOfPage, data, dispatch]);

  const handlePublished = data?.filter((thisEvent) => thisEvent.isPublished && thisEvent)

  const handleSort = useMemo(() => {
    const list = handlePublished ?? [];

    if (newsSort === "") return list;

    return [...list].sort((newsA, newsB) => {
      if (newsSort === "newsRate") {
        return newsB.newsRate?.avg - newsA.newsRate?.avg;
      } else if (newsSort !== "") {
        return newsB[newsSort] - newsA[newsSort];
      }
    });
  }, [handlePublished, newsSort]);

  return (
    <Fragment>
      {isPending && <CardsLoading count={6} />}
      <div
        className={`
          w-full h-max my-6 
          flex ${coursesStyleType ? "flex-col" : "flex-row"}
          flex-wrap gap-5 
          justify-center items-center
        `}
      >
        {handleSort?.map((news) => (
          <EventsPackage
            key={news?.id}
            newsDetail={news}
            coursesStyleType={coursesStyleType}
          />
        ))}
      </div>
    </Fragment>
  );
};

export { EventsList };
