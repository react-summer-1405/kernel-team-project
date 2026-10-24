
const ContactUsHeader = () => {
    return (
        <div className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir="rtl">
        
            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <h1> برای ما پیام ارسال کنید</h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-2xl transition-all">
                به کمک نیاز دارید؟ ما اینجاییم! فرم زیر را پر کنید تا سریعاً با شما تماس بگیریم
            </span>
        </div>
    )
}

export {ContactUsHeader}