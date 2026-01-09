import { createContext, useState } from "react";

export const OrderContext = createContext();

export default function OrderProvider({ children }) {
    const [orders, setOrders] = useState([]);

    const placeOrder = (cart) => {
        const newOrder = {
            id: Date.now(),
            items: cart,
            status: "Pending",
        };

        setOrders(prevOrders => [...prevOrders, newOrder]);
        return newOrder.id;
    };

    const updateStatus = (id, status) => {
        setOrders(prevOrders =>
            prevOrders.map(order =>
                order.id === id ? { ...order, status } : order
            )
        );
    };

    return (
        <OrderContext.Provider
            value={{ orders, placeOrder, updateStatus }}
        >
            {children}
        </OrderContext.Provider>
    );
}
