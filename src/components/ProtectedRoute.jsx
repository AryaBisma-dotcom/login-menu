import React from "react";
import { Route, Navigate } from "react-router-dom";
import Home from "./Home";

const ProtectedRoute = ({ element: Component, isAuthenticated, ...rest }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  } else {
    return <Home />;
  }
};

export default ProtectedRoute;
