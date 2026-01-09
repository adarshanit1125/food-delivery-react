import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

export default function OrderSuccess() {
    return (
        <div className="h-screen flex justify-center items-center bg-green-50">
            <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-10 rounded-2xl shadow-lg text-center"
            >
                <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />

                <h1 className="text-3xl font-bold text-green-600 mb-3">
                    Order Placed Successfully!
                </h1>

                <p className="text-gray-600 mb-6">
                    Your food is being prepared. You can track it anytime.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link
                        to="/orders"
                        className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700"
                    >
                        View Orders
                    </Link>

                    <Link
                        to="/"
                        className="bg-gray-800 text-white px-6 py-2 rounded-xl hover:bg-gray-900"
                    >
                        Back to Home
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
