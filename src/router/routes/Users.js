// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Users = lazy(() => import("../../views/users"))
const Create = lazy(() => import('../../views/users/create'))
const Edit = lazy(() => import('../../views/users/edit'))

const UsersRoutes = [
    {
        element: <Users />,
        path: "/users"
    },
    {
        element: <Create />,
        path: '/users/create'
    },
    {
        element: <Edit />,
        path: '/users/:id/edit'
    }
]

export default UsersRoutes
