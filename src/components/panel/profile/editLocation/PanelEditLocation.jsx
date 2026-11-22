import { useEffect, useState } from "react";
import { LocationPicker } from "../../../common/locationPicker/LocationPicker";
import { useSelector } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProfileInfo } from "../../../../services/api/put-data/editProfile";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const PanelEditLocation = () => {
  const navigate = useNavigate();

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const [location, setLocation] = useState(null);

  const [coordinates] = useState([
    userInfo?.latitude || 35.6892,
    userInfo?.longitude || 51.389,
  ]);

  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: editProfileInfo,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profileInfo"],
      });
    },
  });

  useEffect(() => {
    if (isPending) toast("در حال بار گذاری");
    else if (isSuccess) {
      toast.success("لوکیشن شما با موفقیت بروز شد");
      navigate("/panel/profile/profileLinks");
    } else if (isError) toast.error("مشکلی پیش آمده" + error.message);
  }, [isPending, isError, error, isSuccess, navigate]);

  const handleConfirmLocation = () => {
    console.log(location);

    const formData = new FormData();

    formData.append("Latitude", location?.lat);
    formData.append("Longitude", location?.lng);
    formData.append("BirthDay", userInfo?.birthDay);
    formData.append("Gender", userInfo?.gender);

    mutate(formData);
  };

  return (
    <div className="w-full h-fit py-10">
      <p className="text-[15px] text-(--color-primary)">
        داخل نقشه موقعیت مکانی محل سکونت خود را انتخاب کنید
      </p>

      {/* location */}
      {/* {userInfo && <LocationPicker setLocation={setLocation} coordinates={coordinates} userInfo={userInfo}/>} */}
      {userInfo && (
        <LocationPicker
          key="profile-location"
          setLocation={setLocation}
          coordinates={coordinates}
          userInfo={userInfo}
        />
      )}

      <button
        type="button"
        onClick={handleConfirmLocation}
        className="
                    px-3 py-2 w-fit 
                    bg-(--color-primary) hover:bg-(--color-primary2) 
                    text-white rounded-4xl 
                    cursor-pointer transition-colors
                "
      >
        تایید موقعیت مکانی
      </button>
    </div>
  );
};

export { PanelEditLocation };
