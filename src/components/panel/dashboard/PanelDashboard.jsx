import { useSelector } from "react-redux";
import { PanelDashboardBottomPart } from "./bottom/PanelDashboardBottomPart";
import { PanelDashboardMiddlePart } from "./middle/PanelDashboardMiddlePart";
import { PanelDashboardUpperPart } from "./upper/PanelDashboardUpperPart";
import { useEffect } from "react";
import { useTour } from "@reactour/tour";
import { dashboardSteps } from "../../../configs/tours/DashboardTour";

const PanelDashboard = () => {
  const { setSteps, setCurrentStep, setIsOpen } = useTour();

  const userIInfo = useSelector((state) => state.profileInfo?.userInfo);

  const userHasSeenTour = Number(localStorage.getItem("userId"));

  console.log(userIInfo?.id, userHasSeenTour);

  useEffect(() => {
      if (
        userIInfo?.id &&
        userHasSeenTour != userIInfo?.id &&
        userIInfo?.profileCompletionPercentage <= 80
      ) {
        setSteps(dashboardSteps());
        setCurrentStep(0);
        setIsOpen(true);
        localStorage.setItem("userId", userIInfo?.id);
      }
  }, [userIInfo, userHasSeenTour]);

  return (
    <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">
      {/* greeting and time */}
      <PanelDashboardUpperPart
        userFName={userIInfo?.fName}
        gender={userIInfo?.gender}
      />

      {/* comment date and process */}
      {userIInfo?.profileCompletionPercentage && (
        <PanelDashboardMiddlePart
          profileCompletionPercentage={userIInfo?.profileCompletionPercentage}
        />
      )}

      {/* courses list */}
      <PanelDashboardBottomPart />
    </div>
  );
};

export { PanelDashboard };
