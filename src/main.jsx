import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

//Route guard
import { GuestOnly, UserOnly } from "./util/RouteGuard";

//routes
import App from "./App";
import FrontPage from "./pages/Index";
import Register from "./pages/authentication/Register";
import LogIn from "./pages/authentication/LogIn";
import Dashboard from "./pages/dashboard/Dashboard";

const router = createBrowserRouter([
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
    path: "/Dashboard",
    element: (
      <UserOnly>
        <Dashboard />
      </UserOnly>
    )
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
