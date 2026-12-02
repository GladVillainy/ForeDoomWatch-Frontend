import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

//Route guard
import { GuestOnly, UserOnly } from "./components/util/RouteGuard";

//routes
import App from "./App";
import FrontPage from "./components/index/FrontPage";
import Register from "./components/authentication/Register";
import LogIn from "./components/authentication/LogIn";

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
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
