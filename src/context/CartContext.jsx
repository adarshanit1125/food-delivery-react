import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    const addToCart = (item) => {
        const exists = cart.find(i => i.id === item.id);
        if (exists) {
            setCart(
                cart.map(i =>
                    i.id === item.id ? { ...i, qty: i.qty + 1 } : i
                )
            );
        } else {
            setCart([...cart, { ...item, qty: 1 }]);
        }
    };

    const increaseQty = (id) => {
        setCart(
            cart.map(i =>
                i.id === id ? { ...i, qty: i.qty + 1 } : i
            )
        );
    };

    const decreaseQty = (id) => {
        setCart(
            cart
                .map(i =>
                    i.id === id ? { ...i, qty: i.qty - 1 } : i
                )
                .filter(i => i.qty > 0)
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increaseQty,
                decreaseQty,
                clearCart,
                total,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
