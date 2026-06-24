// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Packages = lazy(() => import("../../views/packages"))
const Create = lazy(() => import('../../views/packages/create'))
const Edit = lazy(() => import('../../views/packages/edit'))

const PackagesRoutes = [
    {
        element: <Packages />,
        path: '/packages'
    },
    {
        element: <Create />,
        path: '/packages/create'
    },
    {
        element: <Edit />,
        path: '/packages/:id/edit'
    }
]

export default PackagesRoutes
