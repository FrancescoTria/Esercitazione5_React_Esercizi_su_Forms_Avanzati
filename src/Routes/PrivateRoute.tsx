import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../components/UserContext";

type PrivateRouteProps = {
  children: React.ReactElement;
};

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const { user } = useUser();

  if (!user || !user.loggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
