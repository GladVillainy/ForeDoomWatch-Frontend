import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

//Route guard
import { GuestOnly, UserOnly } from "./util/RouteGuard";

//routes
import FrontPage from "./pages/Index";
import Register from "./pages/authentication/Register";
import LogIn from "./pages/authentication/LogIn";
import Profil from "./pages/Profil";
import ErrorPage from "./pages/ErrorPage";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import ServerDetail from "./pages/dashboard/ServerDetail";
import VulnerabilityDetail from "./pages/dashboard/VulnerabilityDetail";
import Software from "./pages/dashboard/Software";

//style
import "./stylesheet/index.css";

const router = createBrowserRouter([
  {
    // parent error page, fanger alle børn
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <FrontPage /> },
      {
        path: "/login",
        element: (
          <GuestOnly>
            <LogIn />
          </GuestOnly>
        ),
      },
      {
        path: "/register",
        element: (
          <GuestOnly>
            <Register />
          </GuestOnly>
        ),
      },
      {
        path: "/profil",
        element: (
          <UserOnly>
            <Profil />
          </UserOnly>
        ),
      },
      {
        element: (
          <UserOnly>
            <DashboardLayout />
          </UserOnly>
        ),
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/dashboard/servers/:id", element: <ServerDetail /> },
          {
            path: "/dashboard/vulnerabilities/:id",
            element: <VulnerabilityDetail />,
          },
          { path: "/dashboard/software/:id", element: <Software /> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
