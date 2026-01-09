import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = (role) => {
        login(role);
        if (role === "restaurant") {
            navigate("/restaurant/dashboard");
        } else {
            navigate("/");
        }
    };

    return (
        <div className="h-screen flex justify-center items-center bg-gray-100">
            <div className="bg-white p-8 shadow rounded text-center space-y-4">
                <h2 className="text-2xl font-bold">Login As</h2>

                <button
                    onClick={() => handleLogin("user")}
                    className="w-full bg-green-500 text-white py-2 rounded"
                >
                    User
                </button>

                <button
                    onClick={() => handleLogin("restaurant")}
                    className="w-full bg-blue-500 text-white py-2 rounded"
                >
                    Restaurant
                </button>
            </div>
        </div>
    );
}
