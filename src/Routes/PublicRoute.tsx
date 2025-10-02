import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../components/UserContext";

type PublicRouteProps = {
  children: React.ReactElement;
  redirectTo?: string;
};

export default function PublicRoute({
  children,
  redirectTo = "/profile",
}: PublicRouteProps) {
  const { user } = useUser();

  if (user && user.loggedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
