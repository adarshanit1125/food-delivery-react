import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function FoodCard({ food }) {
    const { cart, addToCart, increaseQty, decreaseQty } =
        useContext(CartContext);

    const cartItem = cart.find(i => i.id === food.id);

    return (
        <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 text-center"
        >
            <h3 className="text-xl font-bold">{food.name}</h3>
            <p className="text-gray-500 mt-1">Fresh & Tasty</p>

            <p className="text-2xl font-semibold mt-3 text-red-500">
                ₹{food.price}
            </p>

            {!cartItem ? (
                <button
                    onClick={() => addToCart(food)}
                    className="mt-4 w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-xl font-semibold"
                >
                    Add to Cart
                </button>
            ) : (
                <div className="mt-4 flex justify-center items-center gap-6">
                    <button
                        onClick={() => decreaseQty(food.id)}
                        className="p-3 bg-gray-200 rounded-full"
                    >
                        <FaMinus />
                    </button>

                    <span className="font-bold text-lg">
                        {cartItem.qty}
                    </span>

                    <button
                        onClick={() => increaseQty(food.id)}
                        className="p-3 bg-gray-200 rounded-full"
                    >
                        <FaPlus />
                    </button>
                </div>
            )}
        </motion.div>
    );
}
