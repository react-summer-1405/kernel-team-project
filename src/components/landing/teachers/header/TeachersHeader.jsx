import heroPicture from "../../../../assets/pictures/teacher/Group-9713 1.png"
import titleLine from "../../../../assets/icons/teacher/line-6.svg"

const TeachersHeader = () => {
    return (
        <div 
            className="w-[90%] mx-auto my-17 flex md:flex-row flex-col items-center justify-center gap-10" 
            dir="rtl"
        >

            <div className="md:w-[35%] flex flex-col gap-6 md:items-start items-center md:text-right text-center">

                <div className="relative w-fit">
                    <h1 className="md:text-4xl text-3xl font-[iranYekanBold] m-4">
                        مدرسان و رهبران ما
                    </h1>
                    <img src={titleLine} className="absolute -bottom-4 right-0 w-[70%]" />
                </div>

                <span className="text-(--color-body) md:text-base text-sm leading-8">
                    کلاس های مسترلایف توسط رهبران صنعت آموزش داده می شود که هیجان زده هستند ابزارها، تکنیک ها و سفرهای حرفه ای خود را با شما به اشتراک بگذارند.                </span>
            </div>

            <img src={heroPicture} className="md:w-[40%] w-[85%]" />
        </div>
    )
}

export {TeachersHeader}