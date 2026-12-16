import { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, LoaderCircle } from "lucide-react";

function AdminProductList({ products, loading, error, onProductDeleted }) {
  const { token } = useAuth();
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    setDeletingId(id);
    setDeleteError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));

        throw new Error(
          data.message || data.error || "Failed to delete product",
        );
      }

      onProductDeleted();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <LoaderCircle className="size-8 animate-spin text-raspberry mx-auto my-10" />
    );
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div>
      {deleteError && (
        <p role="alert" className="bg-red-50 text-red-700 p-4 rounded-xl mb-5">
          {deleteError}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[650px]">
          <thead className="bg-cream text-sm">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b hover:bg-cream/50">
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image || "/images/gelato-hero.jpg"}
                      alt={product.name}
                      className="size-16 rounded-xl object-cover"
                    />

                    <span className="font-semibold">{product.name}</span>
                  </div>
                </td>

                <td className="p-4">${Number(product.price).toFixed(2)}</td>

                <td className="p-4">{product.stock}</td>

                <td className="p-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      product.stock === 0
                        ? "bg-red-100 text-red-700"
                        : product.stock < 10
                          ? "bg-amber-100 text-amber-700"
                          : "bg-pistachio text-chocolate"
                    }`}
                  >
                    {product.stock === 0
                      ? "Sold Out"
                      : product.stock < 10
                        ? "Low Stock"
                        : "In Stock"}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Button asChild variant="outline" size="icon">
                      <Link
                        to={`/admin/products/${product.id}/edit`}
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil className="size-4" />
                      </Link>
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-600"
                      aria-label={`Delete ${product.name}`}
                      disabled={deletingId !== null}
                      onClick={() => handleDelete(product.id)}
                    >
                      {deletingId === product.id ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProductList;
