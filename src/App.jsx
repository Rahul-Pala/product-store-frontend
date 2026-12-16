import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProductDetails from "./components/ProductDetails";
import ReducerDemo from "./components/ReducerDemo";
import CartDemo from "./components/CartDemo";
import CartPage from "./components/CartPage";
import AdminDashboard from "./components/AdminDashboard";
import EditProductForm from "./components/EditProductForm";
import ContactForm from "./components/ContactForm";
import HomePage from "./components/HomePage";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/products" element={<ProductList />} />

          <Route path="/products/:id" element={<ProductDetails />} />

          <Route path="/login" element={<LoginForm />} />

          <Route path="/register" element={<RegisterForm />} />

          <Route path="/cart" element={<CartPage />} />

          <Route path="/contact" element={<ContactForm />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/:id/edit"
            element={
              <ProtectedRoute requiredRole="admin">
                <EditProductForm />
              </ProtectedRoute>
            }
          />

          <Route path="/reducer-demo" element={<ReducerDemo />} />

          <Route path="/cart-demo" element={<CartDemo />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
