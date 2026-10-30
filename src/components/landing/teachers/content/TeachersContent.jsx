import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { getAllTeachers } from "../../../../services/api/get-data/GetAllTeachers"
import { TeacherPackage } from "../../../common/teacherPackage/TeacherPackage"
import titleLine from "../../../../assets/icons/teacher/line-6.svg"

const TeachersContent = () => {

    const {data , isPending , isError} = useQuery({
        queryKey:["allTeachersList"],
        queryFn:getAllTeachers,
    })

    useEffect(() => {
        if (isError) toast.error("مشکلی در یافتن لیست اساتید پیش آمده")
        console.log(data)
    }, [isError , data])

    return (
        <div className="w-[90%] mx-auto my-10 flex flex-col items-center gap-10" dir="rtl">

            <div className="md:w-1/2 flex flex-col items-center gap-3 text-center">

                <div className="flex gap-3">
                    <img src={titleLine} className="w-58 mt-6 mx-10" />
                    <h2 className="text-4xl font-[iranYekanBold]">
                        رهبری ما
                    </h2>
                </div>

                <span className="text-(--color-body) text-xl leading-7">
                    مدیران ما با الگو گرفتن و راهنمایی ما را برای انجام کارهای بزرگ هر روز راهنمایی می کنند. با تجربه در سراسر صنایع، وسعت و عمق تخصص آنها ما را قادر می سازد تا مشکلات را حل کنیم، چشم انداز خود را درک کنیم و به مشتریان خود و یکدیگر خدمات بهتری ارائه دهیم.
                </span>
            </div>

            {isPending && <div className="w-30 h-30 mx-auto rounded-full border-b-6 border-dotted animate-spin"></div>}

            <div className="w-full flex flex-wrap justify-center gap-x-8 gap-y-12">
                {data?.map((teacher) => (
                    <div key={teacher?.teacherId} className="xl:w-[22%] md:w-[30%] sm:w-[45%] w-[80%]">
                        <TeacherPackage teacherInfo={teacher}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export {TeachersContent}