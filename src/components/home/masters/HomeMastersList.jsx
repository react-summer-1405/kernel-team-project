import { PeopleLoading } from "../../common/loading/Loading"
import { useQuery } from "@tanstack/react-query"
import { MastersPackage } from "./mastersPackage/MastersPackage"
import { getAllTeachers } from "../../../services/api/get-data/GetAllTeachers"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"

const HomeMastersList = () => {

    const { t, i18n } = useTranslation()

    const {data , isPending , isError} = useQuery({
        queryKey:["allTeachersList"],
        queryFn:getAllTeachers,
    }) 

    useEffect(() => {
        if (isError) toast.error(t("homeMasters.error")) 
        console.log(data)
    }, [isPending , isError , data , t])

    // const topThree = [...data].sort((a , b) => b.rate - a.rate).slice(0 , 3)
    // console.log(topThree)

    return (
        <div className="w-full h-fit flex flex-col items-center gap-20 my-30" dir={i18n.dir()}>
            
            <div className="flex flex-col items-center gap-4">
                <h1 className="text-4xl font-bold">
                    {t("homeMasters.title")}
                </h1>
                <span className="text-[#787878]">
                    {t("homeMasters.subtitle")}
                </span>
            </div>

            {isPending && <PeopleLoading count={3} />}

            <div className="flex flex-wrap justify-center items-end gap-25">
                {data?.map((item , index) => (
                    index === 0 ? 
                    <MastersPackage key={item?.teacherId} mastersInfo={item} medal={"🥇"} style={"scale-120 md:order-2 order-2"}/> :
                    index === 1 ?
                    <MastersPackage key={item?.teacherId} mastersInfo={item} medal={"🥈"} style={" md:order-1 order-2"}/> :
                    index === 2 &&
                    <MastersPackage key={item?.teacherId} mastersInfo={item} medal={"🥉"} style={"order-3"}/>
                ))}
            </div>
        </div>
    )
}

export {HomeMastersList}