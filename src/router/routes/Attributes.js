// ** React Imports
import { lazy } from "react";
import { Navigate } from "react-router-dom";

const Attributes = lazy(() => import("../../views/attributes"));
const Create = lazy(() => import("../../views/attributes/create"));
const Edit = lazy(() => import("../../views/attributes/edit"));

const AttributesRoutes = [
  {
    path: "/attributes",
    element: <Attributes />,
  },
  {
    element: <Create />,
    path: "/attributes/create",
  },
  {
    element: <Edit />,
    path: "/attributes/:id/edit",
  },
];

export default AttributesRoutes;
