import { Fragment } from "react"
import { Header } from "../../landing/layout/header/Header"
import { Link } from "react-router-dom"

const NotFound = () => {
    return (
        <Fragment>

            <Header />

            <div 
                className="
                    flex flex-col items-center justify-center gap-5 
                    h-fit w-fit 
                    mt-30 mx-auto 
                    text-(--color-primary) text-center
                " 
                dir="rtl"
            >
                <h1 className="h-fit w-fit text-6xl font-bold">
                    404
                </h1>

                <span className="h-fit md:w-80 w-fit text-xl">
                    ما صفحه‌ای که دنبالش هستی رو نتونستیم پیدا کنیم!
                </span>

                <Link 
                    to={"/"}
                    className="
                        h-fit w-fit py-2 px-4 
                        bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                        transition-colors 
                        text-white rounded-4xl"
                >
                    صفحه اصلی
                </Link>
            </div>
        </Fragment>
    )
}

export {NotFound}