import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import ProductForm from "./ProductForm";
import { ArrowLeft, LoaderCircle } from "lucide-react";

function EditProductForm() {
  const { id } = useParams();

  const {
    data: product,
    loading,
    error,
  } = useFetch(`${import.meta.env.VITE_API_URL}/products/${id}`);

  if (loading) {
    return (
      <LoaderCircle className="size-10 animate-spin text-raspberry mx-auto my-24" />
    );
  }

  if (error || !product) {
    return (
      <p className="text-red-600 text-center py-20">
        {error || "Product not found"}
      </p>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <Link
        to="/admin"
        className="inline-flex items-center gap-2 text-raspberry mb-8"
      >
        <ArrowLeft className="size-5" />
        Back to Dashboard
      </Link>

      <h1 className="font-heading text-4xl font-bold">Edit Product</h1>

      <p className="text-chocolate/70 mt-3 mb-8">
        Update the details for {product.name}.
      </p>

      <div className="bg-white border rounded-3xl p-6 md:p-8">
        <img
          src={product.image || "/images/gelato-hero.jpg"}
          alt={product.name}
          className="size-32 object-cover rounded-2xl mb-8"
        />

        <ProductForm key={product.id} product={product} />
      </div>
    </main>
  );
}

export default EditProductForm;
