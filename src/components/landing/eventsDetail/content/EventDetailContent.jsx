import ReactAwesomeStars from "react-awesome-stars-rating";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { addCourseRate } from "../../../../services/api/post-data/AddRate";
// import toast from "react-hot-toast";
// import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import starIcon from "../../../../assets/icons/courses/star.svg";
import DescriptionBlocks from "../../../common/descriptionBlocks/DescriptionBlocks";

export const EventDetailContent = ({ eventData }) => {
  const { t, i18n } = useTranslation();

  // const queryClient = useQueryClient();

  // const rateMutation = useMutation({
  //   mutationFn: addCourseRate,
  //   onSuccess: () => {
  //     toast.success(t("coursesDetail.content.rateSuccess"));
  //     queryClient.invalidateQueries({ queryKey: ["coursesList"] });
  //   },
  //   onError: (error) => {
  //     toast.error(`${t("comments.problem")} ${error.message}`);
  //   },
  // });

  // useEffect(() => {
  //   if (rateMutation.isPending) toast(t("coursesDetail.content.ratePending"));
  // }, [rateMutation]);

  // const handleRating = (value) => {
  //   const data = {
  //     CourseId: eventData?.courseId,
  //     RateNumber: value,
  //   };

  //   rateMutation.mutate(data);
  // };

  return (
    <div
      dir={i18n.dir()}
      className="flex flex-col gap-6 text-sm leading-7  w-167"
    >
      <DescriptionBlocks value={eventData?.description} />
    </div>
  );
};
export default EventDetailContent;
