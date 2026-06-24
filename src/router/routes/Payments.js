// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Payments = lazy(() => import("../../views/payments"))
// const Create = lazy(() => import('../../views/Payments/create'))
const Edit = lazy(() => import('../../views/payments/edit'))

const PaymentsRoutes = [
    {
        element: <Payments />,
        path: '/Transactions'
    },
    // {
    //     element: <Create />,
    //     path: '/Payments/create'
    // },
    {
        element: <Edit />,
        path: '/Transactions/:id/edit'
    }
]

export default PaymentsRoutes
