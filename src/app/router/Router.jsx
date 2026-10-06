import { createBrowserRouter } from "react-router-dom"
import { AuthLayout } from "../../pages/auth/AuthLayout"
import { LoginPage } from "../../pages/auth/login/LoginPage"
import { SignUpPage } from "../../pages/auth/signUp/SignUpPage"
import HomePage from "../../pages/home/HomePage"

const router = createBrowserRouter ([
    {path: "/" , element: <HomePage />},
    {path: "/auth" , element: <AuthLayout />,
        children: [
        {path: "/auth" , element: <LoginPage />},
        {path: "/auth/register" , element: <SignUpPage />},
        ]
    },
])

export default router