import { useTour } from "@reactour/tour";
import { HelpCircle } from "react-feather";

const PageTour = ({ steps }) => {
  const { setSteps, setCurrentStep, setIsOpen } = useTour();

  const handleTour = () => {
    setSteps(steps);
    setCurrentStep(0);
    setIsOpen(true);
  };

  return (
    <button
      className={`
				handle-tour-btn
				w-12 h-12 rounded-full
				shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
				dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff]
				flex justify-center items-center
				cursor-pointer transition-all
				bg-(image:--dark-icon) bg-center bg-size-[50%] bg-no-repeat
				dark:bg-(image:--light-icon)
		`}
      title="راهنمای صفحه"
      onClick={handleTour}
    >
			<HelpCircle />
		</button>
  );
};

export { PageTour };
