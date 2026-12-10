import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function ProductDetails() {
  const { id } = useParams();

  const {
    data: product,
    loading,
    error,
  } = useFetch(
    `https://product-mysql-api-production.up.railway.app/products/${id}`,
  );

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div>
      <h2>{product.name}</h2>

      <p>Price: ${product.price}</p>

      <p>Available Stock: {product.stock}</p>
    </div>
  );
}

export default ProductDetails;
