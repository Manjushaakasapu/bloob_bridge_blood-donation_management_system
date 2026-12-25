import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

    const userName = localStorage.getItem("userName");
    const userRole = localStorage.getItem("userRole");

    if (!userName) {
        return <Navigate to="/login" />;
    }

    if (userRole === "donor") {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;