import { Link } from "react-router-dom"
import phoneIcon from "../../../../assets/icons/panel/dashboard/smart-phone-01-stroke-rounded 2.svg"
import mailIcon from "../../../../assets/icons/panel/dashboard/mail-02-stroke-rounded 1.svg"
import idIcon from "../../../../assets/icons/panel/dashboard/account-setting-03-stroke-rounded 2.svg"
import editIcon from "../../../../assets/icons/panel/dashboard/pencil-edit-01-stroke-rounded 2.svg"
import { Fragment } from "react"

const ProfileUserInfo = ({fName, lName, phoneNumber, gmail, nationalCode, userAbout}) => {
    return (
        <div className="panel-my-important-info w-[94%] mx-auto flex flex-col gap-5 md:flex-row md:justify-between">
            
            {/* right */}
            <div className="w-full md:w-[50%] h-fit">

                {/* upper */}
                <div className="flex flex-wrap items-end gap-x-1.5">
                    <h1 className="text-2xl md:text-3xl font-bold">  
                        {fName == null ? "بی نام" : fName} 
                        {lName == null ? "و نشون" : lName}
                    </h1>
                    <p className="text-(--color-body)">
                        ( دانشجو )
                    </p>
                </div>

                {/* bottom */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-2 mt-3 text-(--color-body)">

                    {/* phone number */}
                    {phoneNumber && <Fragment>
                        <div className="flex items-center gap-1">
                            <img src={phoneIcon} className="h-5" />
                            {phoneNumber}
                        </div>
                        <span className="w-1 h-1 rounded-full bg-(--color-body)"></span>
                    </Fragment>}

                    {/* national code */}
                    {nationalCode && <Fragment>
                        <div className="flex items-center gap-1">
                            <img src={idIcon} className="h-5" />
                            {nationalCode}
                        </div>
                        <span className="w-1 h-1 rounded-full bg-(--color-body)"></span>
                    </Fragment>}

                    {/* email */}
                    {gmail && <div className="flex items-center gap-1">
                        <img src={mailIcon} className="h-5" />
                        {gmail}
                    </div>}
                    <Link to={"/panel/profile/editProfile"}>
                        <img src={editIcon} className="h-5 mr-2" />
                    </Link>
                </div>
            </div>

            {/* left */}
            <div className="w-full md:w-[40%] h-fit">
                <p className="text-(--color-body)"> درباره من</p>
                <p className="mt-4 line-clamp-3">
                    {
                        userAbout == null ? 
                        `من ${fName == null ? "یه آدم بی نام و نشون ،" : fName} دانشجویی نوب سگ هستم که انقدر تنبلم که نمیام چارتا خط راجب خودم بنویسم. بگذریم امیدوارم از نوبیت دربیام و بتونم یه کاری پیدا کنم تو دنیای دیجیتال ، ممنون از همه 😊` : 
                        userAbout
                    }
                </p>
            </div>
        </div>
    )
}

export {ProfileUserInfo}