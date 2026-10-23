import { createBrowserRouter } from "react-router-dom"
import { LoginPage } from "../../pages/auth/login/LoginPage"
import { HomePage } from "../../pages/home/HomePage"
import { AuthLayoutPage } from "../../pages/auth/AuthLayoutPage"
import { LoginVerification } from "../../components/auth/login/LoginVerification"
import { LandingLayoutPage } from "../../pages/landingLayout/LandingLayoutPage"
import { CoursesPage } from "../../pages/courses/CoursesPage"
import { RegisterStep01Page } from "../../pages/auth/register/RegisterStep01Page"
import { RegisterStep02Page } from "../../pages/auth/register/RegisterStep02Page"
import { RegisterStep03Page } from "../../pages/auth/register/RegisterStep03Page"
import { ForgetPassStep01page } from "../../pages/auth/forgetPass/ForgetPassStep01page"
import { ForgetPassStep02page } from "../../pages/auth/forgetPass/ForgetPassStep02page"
import { NotFoundPage } from "../../pages/notFound/NotFoundPage"
import { NewsDetailPage } from "../../pages/newsDetail/NewsDetailPage"
import { NewsPage } from "../../pages/news/NewsPage"
import { CoursesDetailPage } from "../../pages/coursesDetail/coursesDetailPage"
import { PanelLayoutPage } from "../../pages/panel/PanelLayoutPage"

const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingLayoutPage />,
        children: [
            {path: "/" , element: <HomePage />},
            {path: "/courses" , element: <CoursesPage />},
            {path: "/news" , element: <NewsPage />},
            {path: "/news/:id" , element: <NewsDetailPage />},
            {path: "/courses/:id" , element: <CoursesDetailPage />},
        ]
    },
    {
        path: "/auth",
        element: <AuthLayoutPage />,
        children: [
            { path: "/auth", element: <LoginPage /> },
            { path: "/auth/loginVerification", element: <LoginVerification /> },
            { path: "/auth/register", element: <RegisterStep01Page /> },
            { path: "/auth/register/step02", element: <RegisterStep02Page /> },
            { path: "/auth/register/step03", element: <RegisterStep03Page /> },
            { path: "/auth/forgetPassword", element: <ForgetPassStep01page /> },
            { path: "/auth/forgetPassword/step02", element: <ForgetPassStep02page /> },
        ]
    },
    {
        path: "/panel",
        element: <PanelLayoutPage />
    },
    {path:"*" , element:<NotFoundPage />}
])

export default router