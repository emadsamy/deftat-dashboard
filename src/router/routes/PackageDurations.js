// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const PackageDurations = lazy(() => import("../../views/packageDurations"))
// const Create = lazy(() => import('../../views/packageDurations/create'))
const Edit = lazy(() => import('../../views/packageDurations/edit'))

const PackageDurationsRoutes = [
    {
        element: <PackageDurations />,
        path: '/Package-durations'
    },
    // {
    //     element: <Create />,
    //     path: '/Package-durations/create'
    // },
    {
        element: <Edit />,
        path: '/Package-durations/:id/edit'
    }
]

export default PackageDurationsRoutes
