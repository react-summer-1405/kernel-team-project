import { createBrowserRouter } from "react-router-dom"
import { LoginPage } from "../../pages/auth/login/LoginPage"
import HomePage from "../../pages/home/HomePage"
import { AuthLayoutPage } from "../../pages/auth/AuthLayoutPage"
import { LoginVerification } from "../../components/auth/login/LoginVerification"
import { RegisterStep01Page } from "../../pages/auth/register/RegisterStep01Page"
import { RegisterStep02Page } from "../../pages/auth/register/RegisterStep02Page"
import { ForgetPassStep01page } from "../../pages/auth/ForgetPass/ForgetPassStep01page"
import { RegisterStep03 } from "../../components/auth/register/registerStep03"
import { RegisterStep03Page } from "../../pages/auth/register/RegisterStep03Page"

const router = createBrowserRouter ([
    {path: "/" , element: <HomePage />},
    {path: "/auth" , element: <AuthLayoutPage />,
        children: [
        {path: "/auth" , element: <LoginPage />},
        {path: "/auth/loginVerification" , element: <LoginVerification />},
        {path: "/auth/register" , element: <RegisterStep01Page />},
        {path: "/auth/register/step02" , element: <RegisterStep02Page />},
        {path: "/auth/register/step03" , element: <RegisterStep03 />},
        {path: "/auth/forgetPassword" , element: <ForgetPassStep01page />},
        {path: "/auth/forgetPassword/step02" , element: <RegisterStep03Page />},
        ]
    },
])

export default router