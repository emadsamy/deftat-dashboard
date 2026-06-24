// ** React Imports
import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const ProviderContacts = lazy(() => import("../../views/providerContacts"))
const Edit = lazy(() => import('../../views/providerContacts/edit'))

const ProviderContactsRoutes = [
    {
        element: <ProviderContacts />,
        path: '/provider-contacts'
    },
    {
        element: <Edit />,
        path: '/provider-contacts/:id/edit'
    }
]

export default ProviderContactsRoutes
