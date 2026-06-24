// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Tasks = lazy(() => import("../../views/tasks"))
const Create = lazy(() => import('../../views/tasks/create'))
const Edit = lazy(() => import('../../views/tasks/edit'))

const TasksRoutes = [
    {
        element: <Tasks />,
        path: "/tasks"
    },
    {
        element: <Create />,
        path: '/tasks/create'
    },
    {
        element: <Edit />,
        path: '/tasks/:id/edit'
    }
]

export default TasksRoutes
