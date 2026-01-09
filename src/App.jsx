import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Dashboard from "./dashboard/Dashboard";
import OrderSuccess from "./pages/OrderSuccess";
import RestaurantRoute from "./components/RestaurantRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/restaurant/dashboard"
          element={
            <RestaurantRoute>
              <Dashboard />
            </RestaurantRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
