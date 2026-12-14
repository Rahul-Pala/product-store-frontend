import ProtectedRoute from "./components/ProtectedRoute";
import useAuth from "./hooks/useAuth";
import { Routes, Route, Navigate } from "react-router-dom";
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
import { Button } from "@/components/ui/button";
import HomePage from "./components/HomePage";

function App() {
  const { token, setToken, user, setUser } = useAuth();

  const handleLogout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <div>
      <Navbar />
      <div className="flex flex-wrap gap-4 p-6">
        <Button>Order Now</Button>

        <Button variant="secondary">Explore Flavours</Button>

        <Button variant="outline">Contact Us</Button>

        <button className="bg-raspberry text-white px-6 py-2 rounded-lg">
          Tailwind Button
        </button>
      </div>
      <p>{token ? "Authenticated" : "Not authenticated"}</p>
      {user && <p>Role: {user.role}</p>}
      {token && <button onClick={handleLogout}>Logout</button>}

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/products" element={<ProductList />} />

        <Route path="/login" element={<LoginForm />} />

        <Route path="/register" element={<RegisterForm />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/contact" element={<ContactForm />} />

        <Route
          path="/admin/products/:id/edit"
          element={
            <ProtectedRoute requiredRole="admin">
              <EditProductForm />
            </ProtectedRoute>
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
