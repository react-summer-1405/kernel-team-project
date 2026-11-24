import { Loading } from "../../../common/loading/Loading"
import { Link, Outlet } from "react-router-dom"
import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg"
import editIcon from "../../../../assets/icons/panel/pencil-edit-01-stroke-rounded 1.svg"
import homeIconLight from "../../../../assets/icons/panel/home-svgrepo-comLight.svg"
import homeIconDark from "../../../../assets/icons/panel/home-svgrepo-comDark.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { DarkModeBtn } from "../../../landing/layout/header/authAndDark/DarkModeBtn"
import { useQuery } from "@tanstack/react-query"
import { getProfileInfo } from "../../../../services/api/get-data/GetProfileInfo"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { setUserInfo } from "../../../../hooks/redux/ProfileInfoSlice"
import { getCurrentPicture } from "../../../../hooks/profile-picture/Index"
import { PanelNotifications } from "../../notifications/PanelNotifications"
import { useTranslation } from "react-i18next"
import { LanguageSwitcher } from "../../../common/languageSwitcher/LanguageSwitcher"

const PanelLeft = () => {

    const { t, i18n } = useTranslation()


    const dispatch = useDispatch()

    const {data , isPending , isError} = useQuery({
        queryKey:["profileInfo"],
        queryFn:getProfileInfo,
    })

    useEffect(() => {
        dispatch(setUserInfo(data))
        // console.log(data , isPending , isError)
    }, [data , isPending , isError , dispatch])

    return (
        <div className="w-full lg:w-[80%] 2xl:w-full" dir={i18n.dir()}>

            {/* header */}
            <div className="h-16 lg:h-20 px-3 bg-white rounded-2xl shadow dark:bg-gray-900 flex justify-between items-center">

                {/* right */}
                <div className="flex items-center gap-3">

                    <img src={academyLogo} className="w-9 lg:hidden" />

                    <div className="hidden lg:flex items-center gap-3">

                        <Link to={"/panel/profile"} className="w-15 h-15 rounded-full bg-(--color-primary) relative">

                            <div className="w-full h-full rounded-full overflow-hidden">
                                <img 
                                    src={getCurrentPicture(data) ?? userIcon}
                                    className="h-full mx-auto" 
                                />
                            </div>

                            <div 
                                className="
                                    w-5 h-5 rounded-full 
                                    bg-(--color-PartCard) 
                                    absolute bottom-0.5 right-0.5 
                                    flex justify-center items-center
                                "
                            >
                                <img src={editIcon} className="w-[90%]" />
                            </div>
                        </Link>

                        <div className="text-xl text-center">
                            {data?.fName} {data?.lName}
                            <div className="text-[15px] text-(--color-body)">
                                {t("panelLayout.textHeader")} 
                            </div>
                        </div>
                    </div>
                </div>

                {/* left */}
                <div className="flex items-center gap-3">
                    <PanelNotifications />
                    <Link
                        to={"/"}
                        className={`
                            w-12 h-12 rounded-full
                            shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
                            dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff]
                            flex justify-center items-center
                            cursor-pointer transition-all
                            bg-(image:--dark-icon) bg-center bg-size-[50%] bg-no-repeat
                            dark:bg-(image:--light-icon)
                        `}
                        style={{
                            "--dark-icon": `url("${homeIconLight}")`,
                            "--light-icon": `url("${homeIconDark}")`,
                        }}
                    >
                    </Link>
                    <DarkModeBtn />
                    <LanguageSwitcher />
                </div>
            </div>

            {/* content */}
            {isPending ? 
                    <Loading /> : 
                isError ? 
                    <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">{t("panelLayout.textError")}</p> :
                <Outlet />
            }
        </div>
    )
}

export {PanelLeft}