import { Navigate } from "react-router";
import facade from "./components/util/handleHttpErrors";

/**
 * Route guard: Handles and restricts unwanted trafik to a route
 * @param {JSX} prop the route that needs guarded
 * @returns the child if a user is not logged in, else redirect to dashboard
 */

export function guestOnly({ children }) {
  if (facade.loggedIn()) {
    return <Navigate to="/dashboard" />;
  }
  return children;
}

/**
 * Route guard: Handles and restricts unwanted trafik to a route
 * @param {JSX} prop the route that needs guarded
 * @returns Redirect the guest to the frontpage if not logged in
 */

export function userOnly({ children }) {
  if (!facade.loggedIn()) {
    return <Navigate to="/frontpage" />;
  }
  return children;
}
