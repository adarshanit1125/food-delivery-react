import { createContext, useState } from "react";

export const FoodContext = createContext();

export default function FoodProvider({ children }) {
    const [foods, setFoods] = useState([
        { id: 1, name: "Burger", price: 120 },
        { id: 2, name: "Pizza", price: 250 },
        { id: 3, name: "Pasta", price: 180 },
    ]);

    // ADD FOOD
    const addFood = (name, price) => {
        const newFood = {
            id: Date.now(),
            name,
            price: Number(price),
        };
        setFoods(prevFoods => [...prevFoods, newFood]);
    };

    // EDIT FOOD
    const editFood = (id, name, price) => {
        setFoods(prevFoods =>
            prevFoods.map(food =>
                food.id === id
                    ? { ...food, name, price: Number(price) }
                    : food
            )
        );
    };

    // DELETE FOOD
    const deleteFood = (id) => {
        setFoods(prevFoods =>
            prevFoods.filter(food => food.id !== id)
        );
    };

    return (
        <FoodContext.Provider
            value={{ foods, addFood, editFood, deleteFood }}
        >
            {children}
        </FoodContext.Provider>
    );
}
