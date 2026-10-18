import searchIconLight from "../../../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import searchIconDark from "../../../../../../assets/icons/courses/filter/search-01-stroke-rounded 2.svg"
import { useDispatch } from "react-redux"
import { setSearchValue } from "../../../../../../hooks/redux/CourseFilterSlice"

const CourseSearchFilter = () => {

    const dispatch = useDispatch()

    // const [searchValue, setSearchValue] = useState("")
    return (
        <div className="w-[90%]">
            <label htmlFor="searchBox" className="flex items-center gap-2">
                <img src={searchIconLight} className="w-[11%]" />
                جست‌جو دوره
            </label>
            <input 
                type="search" 
                name="searchQuery" 
                id="searchBox" 
                onChange={(e) => dispatch(setSearchValue(e.target.value))}
                placeholder=" جست جو کنید ... "
                className="bg-(--color-squareFooter) w-full h-12 rounded-2xl indent-5 mt-2 text-[15px]"
            />
        </div>
    )
}

export {CourseSearchFilter}