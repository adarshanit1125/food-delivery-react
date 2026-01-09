import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    Preparing: "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
};

export default function Orders() {
    const { orders } = useContext(OrderContext);

    if (orders.length === 0) {
        return (
            <div className="h-screen flex items-center justify-center text-xl text-gray-600">
                No orders placed yet 📦
            </div>
        );
    }

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h2 className="text-2xl font-bold mb-6">My Orders</h2>

            {orders.map(order => (
                <div key={order.id} className="bg-white p-6 shadow rounded mb-4">
                    <div className="flex justify-between items-center mb-3">
                        <p className="font-semibold">Order #{order.id}</p>

                        <span
                            className={`px-3 py-1 rounded text-sm font-medium ${statusColor[order.status]}`}
                        >
                            {order.status}
                        </span>
                    </div>

                    <ul className="text-gray-700">
                        {order.items.map(item => (
                            <li key={item.id}>
                                {item.name} × {item.qty}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
