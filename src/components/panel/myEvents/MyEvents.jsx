import { useQuery } from "@tanstack/react-query"
import { getEventsDetails, getMyRegistrations } from "../../../services/api/get-data/GetEvents"
import { useSelector } from "react-redux";

const MyEvents = () => {
  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

	const {data, isPending} = useQuery({
		queryFn: () => getMyRegistrations(userInfo?.id),
		queryKey: ["myRegisters", userInfo?.id]
	})

	console.log(data);

	return (
		<div>MyEvents</div>
	)
}

export {MyEvents}