import starCircleIcon from "../../../../assets/icons/newsDetail/star-circle-stroke-rounded 1.svg"
const sentence =
    "ری اکت (React) یک کتابخانه جاوا اسکریپتی برای ساخت رابط کاربری بوده که برای ایجاد برنامه‌های تحت وب با استفاده از کامپوننت‌ها، قابل استفاده است. "

const paragraphs = [sentence.repeat(6), sentence.repeat(12)]

export const NewsDetailContent = () => {
    return (
        <article dir="rtl" className="flex flex-col gap-4 lg:gap-6 text-xs lg:text-sm leading-6 lg:leading-7 text-[#272727]">
            {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
            ))}

            {/* امتیاز */}
            <div dir='rtl' className="flex items-center gap-2">
                <div className="flex gap-1 text-yellow-400 text-lg">
                    <img src={starCircleIcon} alt='دایره امتیاز' className='w-5 h-5'/>
                    <span>☆</span>
                    <span>☆</span>
                    <span>☆</span>
                    <span>☆</span>
                    <span>☆</span>
                </div>
                <span>امتیاز بدید</span>
            </div>
        </article>
    )
}
export default NewsDetailContent