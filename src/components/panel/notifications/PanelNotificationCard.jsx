import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { seeNotification } from "../../../services/api/patch-data/SeeNotification"

const PanelNotificationCard = ({notification , isSeen}) => {

    const { id, message, createdAt } = notification

    const queryClient = useQueryClient()

    const seeMutation = useMutation({
        mutationFn: seeNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["myNotifications"] })
            queryClient.invalidateQueries({ queryKey: ["unseenNotifications"] })
        },
        onError: (error) => {
            toast.error("مشکلی پیش آمده " + error.message)
        },
    })

    const handleSee = () => {
        if (isSeen || seeMutation.isPending) return
        seeMutation.mutate(id)
    }

    const handleDate = (date) => {
        if (!date) return ""
        const parsed = new Date(date)
        if (isNaN(parsed.getTime())) return ""

        return new Intl.DateTimeFormat("fa-IR", {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Tehran",
        }).format(parsed)
    }

    return (
        <div
            onClick={handleSee}
            className={`
                w-full p-3 rounded-xl border border-(--color-Footer)
                flex items-start gap-3 transition-colors
                ${isSeen ?
                    "" :
                    "hover:bg-(--color-background3) dark:hover:bg-gray-800 cursor-pointer"
                }
                ${seeMutation.isPending ? "opacity-60" : ""}
            `}
        >

            {/* dot */}
            <span
                className={`
                    w-2.5 h-2.5 mt-1.5 shrink-0 rounded-full
                    ${isSeen ? "bg-(--color-body3)" : "bg-(--color-primary)"}
                `}
            ></span>

            {/* info */}
            <div className="flex-1 min-w-0 flex flex-col gap-1">

                <span className={`text-[15px] wrap-break-word ${isSeen ? "text-(--color-body)" : "font-semibold"}`}>
                    {message}
                </span>

                <span className="text-sm text-(--color-body)">
                    {handleDate(createdAt)}
                </span>
            </div>
        </div>
    )
}

export {PanelNotificationCard}