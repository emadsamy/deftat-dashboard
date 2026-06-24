// ** React Imports
import { Fragment, lazy } from "react";
import { Navigate } from "react-router-dom";
// ** Layouts
import BlankLayout from "@layouts/BlankLayout";
import VerticalLayout from "@src/layouts/VerticalLayout";
import HorizontalLayout from "@src/layouts/HorizontalLayout";
import LayoutWrapper from "@src/@core/layouts/components/layout-wrapper";

// ** Route Components
import PublicRoute from "@components/routes/PublicRoute";

// ** Routes Imports
import ServicesRoutes from "./Services";
import TasksRoutes from "./Tasks";
import AdminsRoutes from "./Admins";
import MainCategoriesRoutes from "./MainCategories";
import SubCategoriesRoutes from "./SubCategories";
import UsersRoutes from "./Users";
import PackagesRoutes from "./Packages";
import PaymentsRoutes from "./Payments";
import ReviewsRoutes from "./Reviews";
import ConfigurationsRoutes from "./Configurations";
import PackageDurationsRoutes from "./PackageDurations";
import ProviderContactsRoutes from "./ProviderContacts";
import QuestionsRoutes from "./Questions";
import ContactUsRoutes from "./ContactUs";
import AttributesRoutes from "./Attributes";
import PrivacyPolicyRoutes from "./PrivacyPolicy";

// ** Utils
import { isObjEmpty } from "@utils";

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />,
};

// ** Document title
const TemplateTitle = `${process.env.REACT_APP_NAME} | Admin Panel`;

// ** Default Route
const DefaultRoute = "/home";

const Home = lazy(() => import("../../views/home/Home"));
const Login = lazy(() => import("../../views/Login"));
const Logout = lazy(() => import("../../views/Logout"));
// const Register = lazy(() => import("../../views/Register"))
// const ForgotPassword = lazy(() => import("../../views/ForgotPassword"))
const Error = lazy(() => import("../../views/Error"));

// ** Merge Routes
const Routes = [
  {
    path: "/",
    index: true,
    element: <Navigate replace to={DefaultRoute} />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/logout",
    element: <Logout />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/error",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "*",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  ...ServicesRoutes,
  ...TasksRoutes,
  ...MainCategoriesRoutes,
  ...SubCategoriesRoutes,
  ...UsersRoutes,
  ...PackagesRoutes,
  ...PaymentsRoutes,
  ...ReviewsRoutes,
  ...AdminsRoutes,
  ...ConfigurationsRoutes,
  ...PackageDurationsRoutes,
  ...ProviderContactsRoutes,
  ...QuestionsRoutes,
  ...ContactUsRoutes,
  ...AttributesRoutes,
  ...PrivacyPolicyRoutes,
];

const getRouteMeta = (route) => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta };
    } else {
      return {};
    }
  }
};

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout) => {
  const LayoutRoutes = [];

  if (Routes) {
    Routes.filter((route) => {
      let isBlank = false;
      // ** Checks if Route layout or Default layout matches current layout
      if (
        (route.meta && route.meta.layout && route.meta.layout === layout) ||
        ((route.meta === undefined || route.meta.layout === undefined) &&
          defaultLayout === layout)
      ) {
        const RouteTag = PublicRoute;

        // ** Check for public or private route
        if (route.meta) {
          route.meta.layout === "blank" ? (isBlank = true) : (isBlank = false);
        }
        if (route.element) {
          const Wrapper =
            // eslint-disable-next-line multiline-ternary
            isObjEmpty(route.element.props) && isBlank === false
              ? // eslint-disable-next-line multiline-ternary
                LayoutWrapper
              : Fragment;

          route.element = (
            <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
              <RouteTag route={route}>{route.element}</RouteTag>
            </Wrapper>
          );
        }

        // Push route to LayoutRoutes
        LayoutRoutes.push(route);
      }
      return LayoutRoutes;
    });
  }
  return LayoutRoutes;
};

const getRoutes = (layout) => {
  const defaultLayout = layout || "vertical";
  const layouts = ["vertical", "horizontal", "blank"];

  const AllRoutes = [];

  layouts.forEach((layoutItem) => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout);

    AllRoutes.push({
      path: "/",
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes,
    });
  });
  return AllRoutes;
};

export { DefaultRoute, TemplateTitle, Routes, getRoutes };
