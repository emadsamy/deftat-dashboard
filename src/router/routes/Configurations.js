// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Configurations = lazy(() => import("../../views/configurations"))
const Create = lazy(() => import('../../views/configurations/create'))
const Edit = lazy(() => import('../../views/configurations/edit'))

const ConfigurationsRoutes = [
    {
        element: <Configurations />,
        path: "/configurations"
    },
    {
        element: <Create />,
        path: '/configurations/create'
    },
    {
        element: <Edit />,
        path: '/configurations/:id/edit'
    }
]

export default ConfigurationsRoutes
