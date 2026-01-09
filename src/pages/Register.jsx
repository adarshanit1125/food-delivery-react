import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        register(name, email, password);
        navigate("/restaurant/dashboard");
    };

    return (
        <div className="h-screen flex justify-center items-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded shadow w-80 space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">
                    Restaurant Register
                </h2>

                <input
                    placeholder="Restaurant Name"
                    className="w-full border p-2"
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border p-2"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border p-2"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button className="w-full bg-green-600 text-white py-2 rounded">
                    Create Account
                </button>
            </form>
        </div>
    );
}
