// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Admins = lazy(() => import("../../views/admins"))
const Create = lazy(() => import('../../views/admins/create'))
const Edit = lazy(() => import('../../views/admins/edit'))

const AdminsRoutes = [
    {
        path: "/admins",
        element: <Admins />
    },
    {
        element: <Create />,
        path: '/admins/create'
    },
    {
        element: <Edit />,
        path: '/admins/:id/edit'
    }
]

export default AdminsRoutes
