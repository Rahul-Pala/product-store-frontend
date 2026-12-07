import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProductDetails from "./components/ProductDetails";

function App() {
  const [token, setToken] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductAdded = () => {
    setRefreshKey((previousKey) => previousKey + 1);
  };

  const handleLogout = () => {
    setToken(null);
  };

  return (
    <div>
      <Navbar token={token} />

      <p>{token ? "Authenticated" : "Not authenticated"}</p>

      {token && <button onClick={handleLogout}>Logout</button>}

      <Routes>
        <Route path="/" element={<h2>Welcome to Product Store</h2>} />

        <Route
          path="/products"
          element={<ProductList refreshKey={refreshKey} />}
        />

        <Route path="/login" element={<LoginForm setToken={setToken} />} />

        <Route path="/register" element={<RegisterForm />} />

        <Route
          path="/admin"
          element={
            token ? (
              <ProductForm token={token} onProductAdded={handleProductAdded} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
}

export default App;
