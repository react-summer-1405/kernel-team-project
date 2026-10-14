import { Link } from "react-router-dom"

const MastersPackage = ({mastersInfo}) => {
    return (
        <div className="flex justify-center items-end gap-10">
            <div className="w-70 h-60 border-4 border-[#E4E4E4] rounded-4xl flex flex-col items-center">

                {/* picture */}
                <img src={mastersInfo[0].picture} className="w-15 h-15 rounded-full bg-[#787878] -mt-7.5 overflow-hidden" />

                {/* name */}
                <h1 className="mt-2 text-lg w-[90%] text-center text truncate">
                    {mastersInfo[0].name}
                </h1>

                {/* license */}
                <span className="mt-1 text-sm w-[90%] text-[#787878] text-center text truncate">
                    {mastersInfo[0].license}
                </span>

                {/* rate */}
                <div className="mt-5 text-3xl font-semibold flex justify-center">
                    🥇{mastersInfo[0].rate}
                </div>

                <span className="mt-1 text-[10px] w-[90%] h-8 text-[#787878] text-center text-wrap truncate">
                    {mastersInfo[0].description}
                </span>

                <Link className="w-[90%] h-7 mt-2.5 flex justify-center items-center bg-[#3772FF] text-white rounded-4xl text-sm">
                    صفحه استاد
                </Link>
            </div>
        </div>
    )
}

export {MastersPackage}