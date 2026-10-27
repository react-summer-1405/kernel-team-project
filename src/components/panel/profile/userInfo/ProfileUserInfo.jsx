import { Link } from "react-router-dom"
import phoneIcon from "../../../../assets/icons/panel/dashboard/smart-phone-01-stroke-rounded 2.svg"
import mailIcon from "../../../../assets/icons/panel/dashboard/mail-02-stroke-rounded 1.svg"
import idIcon from "../../../../assets/icons/panel/dashboard/account-setting-03-stroke-rounded 2.svg"
import editIcon from "../../../../assets/icons/panel/dashboard/pencil-edit-01-stroke-rounded 2.svg"

const ProfileUserInfo = () => {
    return (
        <div className="w-[94%] mx-auto flex flex-col gap-5 md:flex-row md:justify-between">
            
            {/* right */}
            <div className="w-full md:w-[50%] h-fit">

                {/* upper */}
                <div className="flex flex-wrap items-end gap-x-1.5">
                    <h1 className="text-2xl md:text-3xl font-bold">  
                        پارسا آقایی
                    </h1>
                    <p className="text-(--color-body)">
                        ( ادمین ، دانشجو )
                    </p>
                </div>

                {/* bottom */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-2 mt-3 text-(--color-body)">
                    <div className="flex items-center gap-1">
                        <img src={phoneIcon} className="h-5" />
                        09121231234
                    </div>
                    <span className="w-1 h-1 rounded-full bg-(--color-body)"></span>
                    <div className="flex items-center gap-1">
                        <img src={idIcon} className="h-5" />
                        0372235050
                    </div>
                    <span className="w-1 h-1 rounded-full bg-(--color-body)"></span>
                    <div className="flex items-center gap-1">
                        <img src={mailIcon} className="h-5" />
                        Example@gmail.com
                    </div>
                    <Link to={"/panel/profile/editProfile"}>
                        <img src={editIcon} className="h-5 mr-2" />
                    </Link>
                </div>
            </div>

            {/* left */}
            <div className="w-full md:w-[40%] h-fit">
                <p className="text-(--color-body)"> درباره من</p>
                <p className="mt-4 line-clamp-3">
                    من پارسا آقایی دانشجوی نوب سگ هستم که اخیرا دارم یاد میگیرم برنامه نویسی رو و امیدوارم از نوبیت دربیام و بتونم یه کاری پیدا کنم تو دنیای دیجیتال ، ممنون از همه 😊
                </p>
            </div>
        </div>
    )
}

export {ProfileUserInfo}