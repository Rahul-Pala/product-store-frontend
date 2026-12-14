import useFetch from "../hooks/useFetch";
import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";

function AdminProductList({ refreshKey }) {
  const { token } = useAuth();

  const {
    data: products,
    loading,
    error,
    refetch,
  } = useFetch(
    "https://product-mysql-api-production.up.railway.app/products",
    refreshKey,
  );

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `https://product-mysql-api-production.up.railway.app/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      alert("Product deleted successfully");

      refetch();
    } catch (error) {
      alert(error.message);
    }

    refetch();
  };

  if (loading) return <p>Loading products...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      {products?.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
          <p>Stock: {product.stock}</p>

          <Link to={`/admin/products/${product.id}/edit`}>Edit</Link>

          <button onClick={() => handleDelete(product.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminProductList;
