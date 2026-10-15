import { createBrowserRouter } from "react-router-dom"
import { LoginPage } from "../../pages/auth/login/LoginPage"
import { SignUpPage } from "../../pages/auth/signUp/SignUpPage"
import HomePage from "../../pages/home/HomePage"
import { AuthLayoutPage } from "../../pages/auth/AuthLayoutPage"
import { LoginVerification } from "../../components/auth/login/LoginVerification"
import { LandingLayoutPage } from "../../pages/landingLayoutPage/LandingLayoutPage"

const router = createBrowserRouter ([
    {path: "/" , element: <LandingLayoutPage />,
        children: [
        {path: "/" , element: <HomePage />},
        ]
    },
    {path: "/auth" , element: <AuthLayoutPage />,
        children: [
        {path: "/auth" , element: <LoginPage />},
        {path: "/auth/loginVerification" , element: <LoginVerification />},
        {path: "/auth/register" , element: <SignUpPage />},
        ]
    },
])

export default router