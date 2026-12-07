import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Fragment, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import masterIcon from "../../../../assets/icons/news/quill-write-02-stroke-rounded 1.svg";

import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg";
import student from "../../../../assets/icons/courseDetail/students-stroke-rounded 1.svg";
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg";

import { EventsRegisterModal } from "./modal/EventsRegisterModal";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../../hooks/redux/CurrentContentSlice";
import { useActions } from "../../../../hooks/aiActions/useActions";
import { postRegister } from "../../../../services/api/post-data/PostEvents";
import { getItem } from "../../../../hooks/local-storage";
import {
  getCheckRegistrations,
  getRegistrations,
} from "../../../../services/api/get-data/GetEvents";

const EventDetailHeader = ({ eventData }) => {
  const { t, i18n } = useTranslation();
  const isFa = i18n.resolvedLanguage === "fa";

  const token = getItem("token");
  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const handleDate = (date) => {
    if (!date) return "";
    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) return "";

    return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
      calendar: isFa ? "persian" : "gregory",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Tehran",
    }).format(parsed);
  };

  const [showModal, setShowModal] = useState(false);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const eventId = eventData?.id;

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const startDate = new Date(eventData?.beginDate);
  startDate.setHours(0, 0, 0, 0);

  const eventStatus =
    now < startDate
      ? "پیش رو"
      : now?.getTime() === startDate?.getTime()
        ? "درحال برگزاری"
        : "برگزار شده";

  const isInPerson = eventData?.typeName === "حضوری";

  const { mutate, isPending } = useMutation({
    mutationFn: postRegister,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["eventDetails","eventRegisters","eventCheckRegisters"] });
      toast.success("ثبت نام شدید");
    },
  });

  const handleRegister = () => {
    if (userInfo?.profileCompletionPercentage < 80) {
    toast.error("برای ثبت نام باید حداقل ۸۰٪ پروفایل خود را تکمیل کنید");
    return;
  }
    const body = {
      userId: userInfo?.id,
      userName: `${userInfo?.fName} ${userInfo?.lName}`,
      isRegistered: false,
      registeredAt: now,
      eventId: eventId,
    };

    if (!token) return toast.error("ابتدا لاگین کنید");
    if (!userInfo)
      return toast.error("مشکلی در دریافت اطلاعات حساب شما بوجود آمده است");

    mutate(body);
  };

  const registrations = useQuery({
    queryFn: () => getRegistrations(eventId),
    queryKey: ["eventRegisters",eventId],
  });

  const checkRegistrations = useQuery({
    queryFn: () => getCheckRegistrations(eventId, userInfo?.id),
    queryKey: ["eventCheckRegisters",eventId,userInfo?.id],
    enabled: (userInfo?.id && eventId) ? (true) : (false)
  });

  // giving the details to ai
  useEffect(() => {
    if (eventData) {
      dispatch(
        setCurrentContent({
          type: "course",
          id: eventId,
          data: {
            title: eventData.title,
            teacherName: eventData.teacherName,
            description: eventData.describe,
            coursePrice: eventData.cost,
            isLike: eventData.userIsLiked,
            isDislike: eventData.userIsDissLike,
            likeId: eventData.userLikedId,
            dislikeId: eventData.userDissLikeId,
            isUserFavorite: eventData.isUserFavorite,
            userFavoriteId: eventData.userFavoriteId,
            isCourseReserved: eventData.isCourseReseve,
            reservedNote:
              "user can't undo the reserve from course detail page. they can do that from myReserve page in panel",
          },
        }),
      );
    }

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [eventId, dispatch, eventData]);

  return (
    <Fragment>
      <EventsRegisterModal showModal={showModal} setShowModal={setShowModal} />

      <section className="flex flex-col-reverse lg:flex-row gap-10">
        <div className="w-full lg:w-260 min-w-0 h-64 lg:h-107 rounded-3xl overflow-hidden bg-[#4FC3FF]">
          <img
            src={eventData?.image || defaultCourseImage}
            alt={eventData?.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = defaultCourseImage;
            }}
            className="w-full h-full object-cover block"
          />
        </div>

        <div
          dir={i18n.dir()}
          className="relative w-full lg:w-160 border-4 border-gray-200 rounded-3xl p-5 flex flex-col gap-1"
        >
          {eventStatus === "درحال برگزاری" && (
            <div
              className="
								h-fit w-fit px-2.5 py-0.5
								flex justify-center items-center gap-1
								bg-(--color-liveBox) rounded-4xl
								shadow-[0_6px_3px_#6B6B6B1A] text-(--color-danger)
								
							"
            >
              <div className="w-2 h-2 rounded-full bg-(--color-danger) animate-bounce"></div>
              {t("coursePackage.live")}
            </div>
          )}

          <h1 className="text-3xl leading-10">
            {eventData?.title ?? t("coursesDetail.notFound")}
          </h1>

          <div className="flex items-center gap-2 py-2">
            <img src={student} alt="" className="w-5 h-5 rounded-2xl" />
            <span>{registrations?.data?.length ?? 0}</span>
            <p className="text-[#787878]">{t("نفر  ثبت نام کردند")}</p>
          </div>

          <div className="flex gap-2 py-3">
            <div
              className={`
                px-2.5 py-1 truncate max-w-40
                ${eventStatus === "درحال برگزاری" ? `bg-(--color-primary)` : eventStatus === "پیش رو" ? "bg-(--color-accountStatus)" : "bg-(--color-body2)"}
                rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
              `}
            >
              {eventData?.typeName}
            </div>
            <div
              className={`
                px-2.5 py-1 truncate max-w-30
                ${eventStatus === "درحال برگزاری" ? `bg-(--color-primary)` : eventStatus === "پیش رو" ? "bg-(--color-accountStatus)" : "bg-(--color-body2)"}
                rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
              `}
            >
              {eventStatus}
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center gap-2 py-2">
              <img
                src={calenderIcon}
                alt={t("coursesDetail.header.startDate")}
                className="w-5 h-5 rounded-2xl"
              />
              <span>{handleDate(eventData?.beginDate)}</span>
              <p className="text-[#787878]">
                {t("coursesDetail.header.start")}
              </p>
            </div>

            <div className="flex items-center gap-2 py-2">
              <img
                src={masterIcon}
                alt={t("coursesDetail.header.views")}
                className="w-5 h-5 rounded-2xl"
              />
              <span>{eventData?.instructorName}</span>
              <p className="text-[#787878]">{t("مدرس")}</p>
            </div>

            {isInPerson ? (
              eventData?.address && (
                <div className="flex items-center gap-2 py-2">
                  <p className="text-[#787878]">{t("آدرس")}:</p>
                  <span>{eventData.address}</span>
                </div>
              )
            ) : (
              eventData?.meetingLink && (
                <div className="flex items-center gap-2 py-2">
                  <p className="text-[#787878]">{t("لینک جلسه")}:</p>
                  <a
                    href={eventData.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="text-blue-600 underline truncate"
                  >
                    {eventData.meetingLink}
                  </a>
                </div>
              )
            )}
          </div>

          <div className="flex items-center gap-2 py-2">
            <span className="text-2xl">
              {eventData?.cost > 0 ? eventData?.cost : "رایگان"}
            </span>
            <h2 className="text-blue-600 text-sm font-bold">
              {eventData?.cost > 0 && t("coursePackage.currency")}
            </h2>
          </div>

          <div className="flex flex-nowrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleRegister}
              disabled={
                isPending ||
                !!checkRegistrations.data ||
                checkRegistrations.isPending
              }
              className="
								flex-1 min-w-0 px-6 py-2 rounded-4xl
								bg-(--color-primary) hover:bg-(--color-boxHeaderAccount)
								transition-colors shadow
								text-white cursor-pointer
								disabled:opacity-50 disabled:cursor-not-allowed
							"
            >
              {checkRegistrations?.data?.length >= 1 ? t("ثبت نام کردید") : t("ثبت نام کنید")}
            </button>
          </div>
        </div>
      </section>
    </Fragment>
  );
};

export default EventDetailHeader;