import { useContext } from "react";
import { FoodContext } from "../context/FoodContext";
import FoodCard from "../components/FoodCard";
import { motion } from "framer-motion";

export default function Home() {
    const { foods } = useContext(FoodContext);

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-16 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold"
                >
                    Order Your Favorite Food 🍔🍕
                </motion.h1>
                <p className="mt-3 text-lg">
                    Fresh • Fast • Delicious
                </p>
            </div>

            {/* Food Grid */}
            <div className="p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {foods.length === 0 ? (
                    <p className="text-gray-500 text-xl">
                        No food items available
                    </p>
                ) : (
                    foods.map(food => (
                        <FoodCard key={food.id} food={food} />
                    ))
                )}
            </div>
        </div>
    );
}
