import { useEffect } from "react"
import ReactAwesomeStars from "react-awesome-stars-rating"
import toast from "react-hot-toast"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addNewsRate } from "../../../../services/api/post-data/AddRate"

export const NewsDetailContent = ({newsData}) => {

    const queryClient = useQueryClient()

    const rateMutation = useMutation({
        mutationFn: addNewsRate,
        onSuccess: () => {
            toast.success("امتیاز شما با موفقیت ثبت شد")
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    useEffect(() => {
        if (rateMutation.isPending) toast("در حال ثبت امتیاز شما")
    }, [rateMutation])

    const handleRating = (value) => {
        const data = {
            NewsId: newsData?.id,
            RateNumber: value,
        }

        rateMutation.mutate(data)
    }

    return (
        <article dir="rtl" className="flex flex-col gap-6 text-sm leading-7 w-full lg:w-167">

            <p> {newsData?.describe} </p>

            {/* امتیاز */}
            <div dir='rtl' className="flex items-center gap-2">
                <div className="flex flex-row items-center gap-1">
                    <ReactAwesomeStars
                        count={5}
                        value={newsData?.currentUserRateNumber == null ? 0 : newsData?.currentUserRateNumber}
                        onChange={(value) => handleRating(value)}
                        readOnly={newsData?.currentUserRateNumber != null && true}
                        size={24}
                        isHalf={true}
                        emptyIcon={<i className="far fa-star"></i>}
                        halfIcon={<i className="fa fa-star-half-alt"></i>}
                        filledIcon={<i className="fa fa-star"></i>}
                        activeColor="#ffd700"
                    />
                </div>
                <span>امتیاز بدید</span>
            </div>
        </article>
    )
}
export default NewsDetailContent