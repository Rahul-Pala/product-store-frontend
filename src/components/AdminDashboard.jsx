import { useState } from "react";
import ProductForm from "./ProductForm";
import AdminProductList from "./AdminProductList";

function AdminDashboard() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };
  return (
    <div>
      <h1>Admin Dashboard</h1>

      <ProductForm onProductAdded={handleProductAdded} />

      <hr />

      <h2>Manage Products</h2>

      <AdminProductList refreshKey={refreshKey} />
    </div>
  );
}

export default AdminDashboard;
