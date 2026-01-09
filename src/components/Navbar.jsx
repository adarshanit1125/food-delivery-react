import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
    const { restaurant, logout } = useContext(AuthContext);
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-red-600 text-white px-4 py-3">
            <div className="flex justify-between items-center">
                <h1 className="font-bold text-xl">FoodieExpress</h1>

                {/* Mobile menu button */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <FaTimes size={22} /> : <FaBars size={22} />}
                </button>

                {/* Desktop menu */}
                <div className="hidden md:flex gap-6 items-center">
                    <Link to="/">Home</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/orders">Orders</Link>

                    {restaurant && (
                        <Link to="/restaurant/dashboard">Dashboard</Link>
                    )}

                    {restaurant ? (
                        <button onClick={logout}>Logout</button>
                    ) : (
                        <Link to="/login">Restaurant Login</Link>
                    )}
                </div>
            </div>

            {/* Mobile dropdown */}
            {open && (
                <div className="md:hidden flex flex-col gap-4 mt-4">
                    <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                    <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
                    <Link to="/orders" onClick={() => setOpen(false)}>Orders</Link>

                    {restaurant && (
                        <Link
                            to="/restaurant/dashboard"
                            onClick={() => setOpen(false)}
                        >
                            Dashboard
                        </Link>
                    )}

                    {restaurant ? (
                        <button onClick={logout}>Logout</button>
                    ) : (
                        <Link to="/login">Login</Link>
                    )}
                </div>
            )}
        </nav>
    );
}
