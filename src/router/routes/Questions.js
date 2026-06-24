// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Questions = lazy(() => import("../../views/questions"))
const Create = lazy(() => import('../../views/questions/create'))
const Edit = lazy(() => import('../../views/questions/edit'))

const QuestionsRoutes = [
    {
        path: "/questions",
        element: <Questions />
    },
    {
        element: <Create />,
        path: '/questions/create'
    },
    {
        element: <Edit />,
        path: '/questions/:id/edit'
    }
]

export default QuestionsRoutes
