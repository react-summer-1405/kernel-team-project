import { useTranslation } from "react-i18next"
import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg"
import { HeaderNavigates } from "./headerNavigates/HeaderNavigates"
import { HeaderHumber } from "./humberMenu/HeaderHumber"
import { AuthAndDark } from "./authAndDark/AuthAndDark"
import { LanguageSwitcher } from "../../../common/languageSwitcher/LanguageSwitcher"

const Header = () => {
  return (
    <div
      id="head-of-layout"
      className="lg:w-[95%] md:w-[97%] w-full h-fit lg:mx-auto py-[1%] flex justify-between items-center relative"
      dir="rtl"
    >
      {/* logo */}
      <div className="flex items-center gap-5">
        {/* logo */}
        <img src={academyLogo} className="w-10" />

        {/* note */}
        <div className="text-[#3772FF] text-lg font-bold hidden lg:block">
          آکادمی کدنویسی بحر
        </div>

    const { t, i18n } = useTranslation()

    return (
        <div className="lg:w-[95%] md:w-[97%] w-full h-fit lg:mx-auto py-[1%] flex justify-between items-center relative" dir={i18n.dir()}>
            {/* logo */}
            <div className="flex items-center gap-5">

                {/* logo */}
                <img src={academyLogo} className="w-10"/>

                {/* note */}
                <div className="text-[#3772FF] text-lg font-bold hidden lg:block">
                    {t("header.academyName")}
                </div>
            </div>

            {/* navigates */}
            <div className="flex justify-center items-center gap-12">

                {/* home */}
                <HeaderNavigates navigateTo={"/"} note={t("header.home")}/>

                {/* courses */}
                <HeaderNavigates navigateTo={"/courses"} note={t("header.courses")}/>

                {/* news */}
                <HeaderNavigates navigateTo={"/news"} note={t("header.news")}/>

                {/* contact us */}
                <HeaderNavigates navigateTo={"/contactUs"} note={t("header.contactUs")}/>
            </div>

            <div className="lg:flex hidden items-center gap-5">
                <LanguageSwitcher />
                <AuthAndDark parentStyle={"flex items-center gap-5"}/>
            </div>

      {/* humber menu */}
      <HeaderHumber academyLogo={academyLogo} />
    </div>
  );
};

export { Header };
