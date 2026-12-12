import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getMyRegistrations } from "../../../services/api/get-data/GetEvents";
import { PersianCalendar } from "persian-calendar-suite";
import { Loading } from "../../common/loading/Loading";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useNavigate } from "react-router-dom";

const MyEvents = () => {
  const { t, i18n } = useTranslation();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const { data, isPending, isError } = useQuery({
    queryFn: () => getMyRegistrations(userInfo?.id),
    queryKey: ["myRegisters", userInfo?.id],
    enabled: !!userInfo?.id,
  });

  const calenderEvents = data?.map((event) => {
    const start = new Date(event?.data.beginDate);

    return {
      id: Number(event?.data.id),
      title: event?.data.title,
      date: start.toLocaleDateString("en-CA", {
        timeZone: "Asia/Tehran",
      }),
      startTime: start.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Tehran",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      endTime: "22:00",
      color: "#7367f0",
      description: event?.data.description,
      readOnly: true,
    };
  });

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutEventsPage:
          "The My Events page allows users to view and manage the events they have registered for. Users can: View a list of events they have registered for. Check the admin's approval status for each registration. Open an event's detail page.nRemove an event from their registered events list. Use the available page data to answer questions about the user's event registrations. Do not assume a registration has been approved unless its status indicates that.",
        myEventsList: data?.map((event) => ({
          id: event?.data.id,
          title: event?.data.title,
          description: event?.data.description,
          image: event?.data.image,
          type: event?.data.typeName,
          instructor: event?.data.instructorName,
          date: event?.data.beginDate,
          capacity: event?.data.capacity,
          price: event?.data.cost,
          isPublished: event?.data.isPublished,
          address: event?.data.address,
          meetingLink: event?.data.meetingLink,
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
        <div className="text-3xl"> رویداد های من </div>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

          <div className="my-events-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("PanelMyEvents.loadingError.text1")}
              </p>
            ) : calenderEvents?.length === 0 ? (
              <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
                {t("PanelMyEvents.empty")}
              </p>
            ) : (
              <PersianCalendar
                events={calenderEvents ?? []}
                initialView="month"
                editable={false}
                onEventClick={(event) => {
                  navigate(`/events/${event.id}`);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { MyEvents };
