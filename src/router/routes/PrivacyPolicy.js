// ** React Imports
import { lazy } from "react";
import { Navigate } from "react-router-dom";

const PrivacyPolicy = lazy(() => import("../../views/privacyPolicy"));
const Create = lazy(() => import("../../views/privacyPolicy/create"));
const Edit = lazy(() => import("../../views/privacyPolicy/edit"));

const PrivacyPolicyRoutes = [
  {
    path: "/privacy-policy",
    element: <PrivacyPolicy />,
  },
  {
    element: <Create />,
    path: "/privacy-policy/create",
  },
  {
    element: <Edit />,
    path: "/privacy-policy/:id/edit",
  },
];

export default PrivacyPolicyRoutes;
