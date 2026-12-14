import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import EditProductInputs from "./EditProductInputs";

function EditProductForm() {
  const { id } = useParams();

  const {
    data: product,
    loading,
    error,
  } = useFetch(
    `https://product-mysql-api-production.up.railway.app/products/${id}`,
  );

  if (loading) return <p>Loading product...</p>;

  if (error) return <p>{error}</p>;

  if (!product) return <p>Product not found.</p>;

  return (
    <div>
      <h2>Edit Product</h2>

      <EditProductInputs key={product.id} product={product} />
    </div>
  );
}

export default EditProductForm;
