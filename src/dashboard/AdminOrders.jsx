import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

const statusBtn = {
    Pending: "bg-yellow-500",
    Preparing: "bg-blue-500",
    Completed: "bg-green-500",
};

export default function AdminOrders() {
    const { orders, updateStatus } = useContext(OrderContext);

    if (orders.length === 0) {
        return <p className="mt-6">No incoming orders</p>;
    }

    return (
        <div className="mt-6 space-y-4">
            {orders.map(order => (
                <div key={order.id} className="bg-white p-6 shadow rounded">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold">Order #{order.id}</h3>
                        <span className="text-sm text-gray-600">
                            Status: {order.status}
                        </span>
                    </div>

                    <ul className="mb-4">
                        {order.items.map(item => (
                            <li key={item.id}>
                                {item.name} × {item.qty}
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-3">
                        <button
                            onClick={() => updateStatus(order.id, "Preparing")}
                            className={`text-white px-4 py-1 rounded ${statusBtn.Preparing}`}
                        >
                            Prepare
                        </button>

                        <button
                            onClick={() => updateStatus(order.id, "Completed")}
                            className={`text-white px-4 py-1 rounded ${statusBtn.Completed}`}
                        >
                            Complete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
