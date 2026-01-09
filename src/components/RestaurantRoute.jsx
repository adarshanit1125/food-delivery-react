import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function RestaurantRoute({ children }) {
    const { role } = useContext(AuthContext);

    if (role !== "restaurant") {
        return <Navigate to="/login" />;
    }

    return children;
}
