import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

//routes
import App from "./App";
import FrontPage from "./FrontPage";
import Register from "./components/authentication/Register";
import LogIn from "./components/authentication/login";

const router = createBrowserRouter([
  { path: "/", element: <FrontPage /> },
  { path: "/login", element: <LogIn /> },
  { path: "/register", element: <Register /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
