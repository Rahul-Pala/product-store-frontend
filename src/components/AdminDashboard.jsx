import { useState } from "react";
import ProductForm from "./ProductForm";
import AdminProductList from "./AdminProductList";
import useFetch from "../hooks/useFetch";
import { Package, Boxes, AlertTriangle } from "lucide-react";

function AdminDashboard() {
  const [refreshKey, setRefreshKey] = useState(0);

  const {
    data: products,
    loading,
    error,
  } = useFetch(
    `${import.meta.env.VITE_API_URL}/products?limit=100&refresh=${refreshKey}`,
  );

  const productList = products || [];

  const stats = [
    {
      title: "Total Products",
      value: productList.length,
      icon: Package,
      color: "bg-strawberry",
    },
    {
      title: "Total Stock",
      value: productList.reduce((sum, p) => sum + Number(p.stock), 0),
      icon: Boxes,
      color: "bg-pistachio",
    },
    {
      title: "Low Stock",
      value: productList.filter((p) => p.stock < 10).length,
      icon: AlertTriangle,
      color: "bg-amber-100",
    },
  ];

  const refreshProducts = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
        Gelato Bliss Management
      </p>

      <h1 className="font-heading text-4xl md:text-5xl font-bold mt-3">
        Admin Dashboard
      </h1>

      <p className="text-chocolate/70 mt-3">
        Manage your flavours, pricing and inventory.
      </p>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.title} className={`${stat.color} rounded-3xl p-6`}>
              <Icon className="size-8 mb-5" />

              <p className="text-sm font-medium">{stat.title}</p>

              <p className="text-4xl font-bold mt-2">
                {loading || error ? "—" : stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Add Product */}
      <section className="bg-white border rounded-3xl p-6 md:p-8 mt-10">
        <h2 className="font-heading text-3xl font-bold mb-6">
          Add New Flavour
        </h2>

        <ProductForm onProductAdded={refreshProducts} />
      </section>

      {/* Manage Products */}
      <section className="bg-white border rounded-3xl p-6 md:p-8 mt-10">
        <h2 className="font-heading text-3xl font-bold mb-6">
          Manage Products
        </h2>

        <AdminProductList
          products={productList}
          loading={loading}
          error={error}
          onProductDeleted={refreshProducts}
        />
      </section>
    </main>
  );
}

export default AdminDashboard;
