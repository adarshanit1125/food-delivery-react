import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import MenuManager from "./MenuManager";

export default function Dashboard() {
    const { orders, updateStatus } = useContext(OrderContext);

    return (
        <div className="p-6 sm:p-10 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-8">
                Restaurant Dashboard 🍽️
            </h1>

            {/* ORDERS */}
            <h2 className="text-2xl font-semibold mb-4">Orders</h2>

            {orders.length === 0 ? (
                <div className="bg-white p-6 rounded-xl shadow text-gray-500 mb-10">
                    No orders received yet
                </div>
            ) : (
                <div className="space-y-6 mb-12">
                    {orders.map(order => (
                        <div
                            key={order.id}
                            className="bg-white rounded-xl shadow p-6"
                        >
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-3">
                                <h3 className="font-semibold">
                                    Order #{order.id}
                                </h3>

                                <span
                                    className={`px-3 py-1 rounded text-sm font-medium w-fit
                    ${order.status === "Pending"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : order.status === "Preparing"
                                                ? "bg-blue-100 text-blue-700"
                                                : "bg-green-100 text-green-700"
                                        }
                  `}
                                >
                                    {order.status}
                                </span>
                            </div>

                            <ul className="mb-4 text-gray-700">
                                {order.items.map(item => (
                                    <li key={item.id}>
                                        {item.name} × {item.qty}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={() =>
                                        updateStatus(order.id, "Preparing")
                                    }
                                    disabled={order.status !== "Pending"}
                                    className={`px-5 py-2 rounded text-white
                    ${order.status !== "Pending"
                                            ? "bg-gray-400"
                                            : "bg-blue-600"
                                        }
                  `}
                                >
                                    Prepare
                                </button>

                                <button
                                    onClick={() =>
                                        updateStatus(order.id, "Completed")
                                    }
                                    disabled={order.status === "Completed"}
                                    className={`px-5 py-2 rounded text-white
                    ${order.status === "Completed"
                                            ? "bg-gray-400"
                                            : "bg-green-600"
                                        }
                  `}
                                >
                                    Complete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* MENU MANAGER */}
            <h2 className="text-2xl font-semibold mb-4">
                Menu Management
            </h2>

            <MenuManager />
        </div>
    );
}
