// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const MainCategories = lazy(() => import("../../views/mainCategories"))
const Create = lazy(() => import('../../views/mainCategories/create'))
const Edit = lazy(() => import('../../views/mainCategories/edit'))

const MainCategoriesRoutes = [
    {
        path: "/main-categories",
        element: <MainCategories />
    },
    {
        element: <Create />,
        path: '/main-categories/create'
    },
    {
        element: <Edit />,
        path: '/main-categories/:id/edit'
    }
]

export default MainCategoriesRoutes
