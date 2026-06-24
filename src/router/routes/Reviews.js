// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Reviews = lazy(() => import("../../views/reviews"))
const Create = lazy(() => import('../../views/reviews/create'))
const Edit = lazy(() => import('../../views/reviews/edit'))

const ReviewsRoutes = [
    {
        element: <Reviews />,
        path: "/reviews"
    },
    {
        element: <Create />,
        path: '/reviews/create'
    },
    {
        element: <Edit />,
        path: '/reviews/:id/edit'
    }
]

export default ReviewsRoutes
