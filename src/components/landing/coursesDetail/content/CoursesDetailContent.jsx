import ReactAwesomeStars from "react-awesome-stars-rating"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addCourseRate } from "../../../../services/api/post-data/AddRate"
import toast from "react-hot-toast"
import { useEffect } from "react"
import starIcon from "../../../../assets/icons/courses/star.svg"

export const CoursesDetailContent = ({coursesData}) => {

    const queryClient = useQueryClient()

    const rateMutation = useMutation({
        mutationFn: addCourseRate,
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
            CourseId: coursesData?.courseId,
            RateNumber: value,
        }

        rateMutation.mutate(data)
    }

    return (
        <div dir="rtl" className="flex flex-col gap-6 text-sm leading-7  w-167">

            <p> {coursesData?.describe} </p>

            {/* امتیاز */}
            <div dir='rtl' className="flex items-center gap-2">

                <div className="flex flex-row items-center gap-1">
                    <div title="میانگین امتیاز" className="flex items-start text-sm">
                        (<p className="w-10 truncate" dir="ltr">{coursesData?.currentRate}</p>
                        <img src={starIcon} className="w-4 mr-0.5" />)
                    </div>

                    <ReactAwesomeStars
                        count={5}
                        value={coursesData?.currentUserRateNumber == null ? 0 : coursesData?.currentUserRateNumber}
                        onChange={(value) => handleRating(value)}
                        readOnly={coursesData?.currentUserRateNumber != null && true}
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
        </div>
    )
}
export default CoursesDetailContent