import { useQueries } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { Loading } from "../../common/loading/Loading";
import { getCoursesFilterPage } from "../../../services/api/get-data/CoursesDetail";
import { CompareHeader } from "./header/CompareHeader";
import { CompareTable } from "./table/CompareTable";
import { CompareTechnologies } from "./technologies/CompareTechnologies";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const Compare = () => {
  const { t, i18n } = useTranslation();

  const { firstId, secondId } = useParams();

  const dispatch = useDispatch();

  const results = useQueries({
    queries: [firstId, secondId].map((id) => ({
      queryKey: ["courseDetail", id],
      queryFn: () => getCoursesFilterPage({ CourseId: id }),
    })),
  });

  const isPending = results.some((result) => result.isPending);
  const isError = results.some((result) => result.isError);
  const courses = results.map((result) => result.data);

  // giving the courses to ai
  useEffect(() => {
    if (!results.every((result) => result.isSuccess)) return
      dispatch(
        setCurrentContent({
          type: "courseComparison",
          courses: [
            {
              id: courses[0].courseId,
              title: courses[0].title,
              miniDescribe: courses[0].miniDescribe,
              price: courses[0].cost,
              level: courses[0].courseLevelName,
              technology: courses[0].technology,
              startDate: courses[0].startTime,
              endDate: courses[0].endTime,
              studentCount: courses[0].studentCount,
              technologyList: courses[0].courseTech,
            },
            {
              id: courses[1].courseId,
              title: courses[1].title,
              miniDescribe: courses[1].miniDescribe,
              price: courses[1].cost,
              level: courses[1].courseLevelName,
              technology: courses[1].technology,
              startDate: courses[1].startTime,
              endDate: courses[1].endTime,
              studentCount: courses[1].studentCount,
              technologyList: courses[1].courseTech,
            },
          ],
        }),
      );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch, courses[0], courses[1]]);

  useEffect(() => {
    if (isError) return toast.error(t("compare.error"));
    console.log(courses);
  }, [isError, t]);

  return (
    <div
      dir={i18n.dir()}
      className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 [&_*]:max-w-full"
    >
      {isPending ? (
        <Loading />
      ) : (
        <Fragment>
          <CompareHeader courses={courses} />

          <CompareTable courses={courses} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {courses.map((course) => (
              <CompareTechnologies key={course?.courseId} course={course} />
            ))}
          </div>
        </Fragment>
      )}
    </div>
  );
};

export { Compare };
