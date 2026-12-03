import { Outlet } from "react-router-dom"
import { AiChat } from "./landing/layout/header/aiAssistant/AiChat"

const RootLayout = () => {
    return (
        <>
            {/* pages */}
            <Outlet />

            {/* ai chat */}
            <AiChat />
        </>
    )
}

export {RootLayout}