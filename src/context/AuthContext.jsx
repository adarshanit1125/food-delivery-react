import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
    const [role, setRole] = useState(
        localStorage.getItem("role") || null
    );

    const login = (selectedRole) => {
        setRole(selectedRole);
        localStorage.setItem("role", selectedRole);
    };

    const logout = () => {
        setRole(null);
        localStorage.removeItem("role");
    };

    return (
        <AuthContext.Provider value={{ role, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
