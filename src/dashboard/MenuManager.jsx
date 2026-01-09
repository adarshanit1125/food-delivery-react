import { useContext, useState } from "react";
import { FoodContext } from "../context/FoodContext";
import { FaTrash, FaEdit, FaSave, FaTimes } from "react-icons/fa";

export default function MenuManager() {
    const { foods, addFood, deleteFood, editFood } =
        useContext(FoodContext);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editPrice, setEditPrice] = useState("");

    const handleAdd = () => {
        if (!name || !price) return;
        addFood(name, price);
        setName("");
        setPrice("");
    };

    const startEdit = (food) => {
        setEditId(food.id);
        setEditName(food.name);
        setEditPrice(food.price);
    };

    const saveEdit = () => {
        editFood(editId, editName, editPrice);
        setEditId(null);
    };

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
                Manage Menu 🍔
            </h2>

            {/* ADD FOOD */}
            <div className="flex gap-3 mb-6">
                <input
                    placeholder="Food name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="border p-2 flex-1 rounded"
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="border p-2 w-28 rounded"
                />
                <button
                    onClick={handleAdd}
                    className="bg-green-600 text-white px-4 rounded"
                >
                    Add
                </button>
            </div>

            {/* FOOD LIST */}
            <ul className="space-y-3">
                {foods.map(food => (
                    <li
                        key={food.id}
                        className="flex justify-between items-center border p-3 rounded"
                    >
                        {editId === food.id ? (
                            <div className="flex gap-2 flex-1">
                                <input
                                    value={editName}
                                    onChange={e => setEditName(e.target.value)}
                                    className="border p-1 flex-1 rounded"
                                />
                                <input
                                    type="number"
                                    value={editPrice}
                                    onChange={e => setEditPrice(e.target.value)}
                                    className="border p-1 w-24 rounded"
                                />
                            </div>
                        ) : (
                            <span className="font-medium">
                                {food.name} – ₹{food.price}
                            </span>
                        )}

                        <div className="flex gap-3 ml-4">
                            {editId === food.id ? (
                                <>
                                    <button
                                        onClick={saveEdit}
                                        className="text-green-600"
                                    >
                                        <FaSave />
                                    </button>
                                    <button
                                        onClick={() => setEditId(null)}
                                        className="text-gray-500"
                                    >
                                        <FaTimes />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => startEdit(food)}
                                        className="text-blue-600"
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        onClick={() => deleteFood(food.id)}
                                        className="text-red-600"
                                    >
                                        <FaTrash />
                                    </button>
                                </>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
