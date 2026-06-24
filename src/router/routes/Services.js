// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Services = lazy(() => import("../../views/services"))
const Create = lazy(() => import('../../views/services/create'))
const Edit = lazy(() => import('../../views/services/edit'))

const ServicesRoutes = [
    {
        element: <Services />,
        path: "/services"
    },
    {
        element: <Create />,
        path: '/services/create'
    },
    {
        element: <Edit />,
        path: '/services/:id/edit'
    }
]

export default ServicesRoutes
