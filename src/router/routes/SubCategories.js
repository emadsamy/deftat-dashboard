// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const SubCategories = lazy(() => import("../../views/subCategories"))
const Create = lazy(() => import('../../views/subCategories/create'))
const Edit = lazy(() => import('../../views/subCategories/edit'))

const SubCategoriesRoutes = [
    {
        path: "/sub-categories",
        element: <SubCategories />
    },
    {
        element: <Create />,
        path: '/sub-categories/create'
    },
    {
        element: <Edit />,
        path: '/sub-categories/:id/edit'
    }
]

export default SubCategoriesRoutes
