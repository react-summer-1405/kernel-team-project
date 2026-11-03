import { useQuery } from "@tanstack/react-query"
import { Fragment, useEffect, useState } from "react"
import toast from "react-hot-toast"
import { getNewsFilterPage } from "../../../services/api/get-data/GetNews"
import { NewsPackage } from "../../common/newsPackage/NewsPakage"

const HomeNewsList = () => {

    const [RowsOfPage] = useState(4)

    const params ={
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["getNewsFilterPage" , params],
        queryFn: () => getNewsFilterPage(params),
    })

    useEffect(() => {
        if (isError) toast.error("خطایی در دریافت لیست نیوزها ها رخ داده است")
    }, [isError , data])

    return (
        <Fragment>

            {/* title */}
            <div className="flex flex-col items-center gap-4 mt-30 ">
                <h1 className="text-4xl font-bold">
                    اخبار و مقالات هفته
                </h1>
                <span className="text-[#787878]">
                    خبر ها و مقاله هایی که در این هفته منتشر شدند
                </span>
            </div>

            {isPending && <div className="w-30 h-30 mt-16 mx-auto rounded-full border-b-6 border-dotted animate-spin"></div>}
            <div 
                dir="rtl"
                className={`
                    w-full h-max mt-6 mb-25 
                    flex flex-row
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                {data?.news?.map((news) => (
                    <NewsPackage key={news?.id} newsDetail={news}/>
                ))}
            </div>
        </Fragment>
    )
}

export {HomeNewsList}