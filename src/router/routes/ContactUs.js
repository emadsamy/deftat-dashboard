// ** React Imports
import { lazy } from "react";
import { Navigate } from "react-router-dom";

const ContactUs = lazy(() => import("../../views/contactUs"));
const Edit = lazy(() => import("../../views/contactUs/edit"));

const ContactUsRoutes = [
  {
    element: <ContactUs />,
    path: "/contact-us",
  },
  {
    element: <Edit />,
    path: "/contact-us/:id/edit",
  },
];

export default ContactUsRoutes;
