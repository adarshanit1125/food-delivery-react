import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function Cart() {
    const { cart, increaseQty, decreaseQty, total, clearCart } =
        useContext(CartContext);
    const { placeOrder } = useContext(OrderContext);
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="h-screen flex items-center justify-center text-xl text-gray-500">
                Your cart is empty 🍽️
            </div>
        );
    }

    return (
        <div className="p-6 sm:p-10 bg-gray-50 min-h-screen">
            <h2 className="text-3xl font-bold mb-8">Your Cart</h2>

            <div className="space-y-5">
                {cart.map(item => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl shadow p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                    >
                        <div>
                            <h3 className="text-lg font-semibold">{item.name}</h3>
                            <p className="text-gray-500">₹{item.price}</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => decreaseQty(item.id)}
                                className="p-3 bg-gray-200 rounded-full"
                            >
                                <FaMinus />
                            </button>

                            <span className="font-bold text-lg">{item.qty}</span>

                            <button
                                onClick={() => increaseQty(item.id)}
                                className="p-3 bg-gray-200 rounded-full"
                            >
                                <FaPlus />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-10 bg-white rounded-xl shadow p-6 flex flex-col sm:flex-row sm:justify-between gap-4 items-center">
                <h3 className="text-2xl font-bold">Total: ₹{total}</h3>

                <button
                    onClick={() => {
                        placeOrder(cart);
                        clearCart();
                        navigate("/order-success");
                    }}
                    className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-xl text-lg font-semibold"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
}
