import { useState } from "react";
import useAuth from "./hooks/useAuth";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProductDetails from "./components/ProductDetails";
import ReducerDemo from "./components/ReducerDemo";
import CartDemo from "./components/CartDemo";
import CartPage from "./components/CartPage";

function App() {
  const { token, setToken, user, setUser } = useAuth();

  const handleLogout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <div>
      <Navbar />

      <p>{token ? "Authenticated" : "Not authenticated"}</p>
      {user && <p>Role: {user.role}</p>}
      {token && <button onClick={handleLogout}>Logout</button>}

      <Routes>
        <Route path="/" element={<h2>Welcome to Product Store</h2>} />

        <Route
          path="/products"
          element={<ProductList />}
        />

        <Route path="/login" element={<LoginForm />} />

        <Route path="/register" element={<RegisterForm />} />

        <Route
          path="/admin"
          element={
            !token ? (
              <Navigate to="/login" replace />
            ) : user?.role === "admin" ? (
              <ProductForm />
            ) : (
              <Navigate to="/products" replace />
            )
          }
        />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/reducer-demo" element={<ReducerDemo />} />
        <Route path="/cart-demo" element={<CartDemo />} />
      </Routes>
    </div>
  );
}

export default App;
