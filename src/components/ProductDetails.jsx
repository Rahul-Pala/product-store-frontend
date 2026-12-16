import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useCart from "../hooks/useCart";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingBag, LoaderCircle } from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useCart();

  const {
    data: product,
    loading,
    error,
  } = useFetch(`${import.meta.env.VITE_API_URL}/products/${id}`);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <LoaderCircle className="size-10 animate-spin text-raspberry" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-24">
        <h2 className="font-heading text-3xl font-bold">
          {error || "Product not found"}
        </h2>

        <Button asChild className="mt-6 rounded-full">
          <Link to="/products">Back to Flavours</Link>
        </Button>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-chocolate/70 hover:text-raspberry mb-8"
      >
        <ArrowLeft className="size-5" />
        Back to Flavours
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Product Image */}
        <div className="rounded-3xl overflow-hidden aspect-square shadow-lg">
          <img
            src={product.image || "/images/gelato-hero.jpg"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Information */}
        <div>
          <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
            Handcrafted Gelato
          </p>

          <h1 className="font-heading text-4xl md:text-6xl font-bold mt-4">
            {product.name}
          </h1>

          <p className="text-raspberry text-4xl font-bold mt-6">
            ${Number(product.price).toFixed(2)}
          </p>

          <p className="text-lg text-chocolate/70 leading-relaxed mt-6">
            {product.description ||
              "Discover a little happiness in every scoop."}
          </p>

          <div className="mt-6">
            <span
              className={`inline-block rounded-full px-4 py-2 text-sm font-medium ${
                product.stock > 0
                  ? "bg-pistachio text-chocolate"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {product.stock > 0 ? `${product.stock} available` : "Sold Out"}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <Button
              className="rounded-full h-12 px-8"
              disabled={product.stock <= 0}
              onClick={() =>
                dispatch({
                  type: "ADD_TO_CART",
                  payload: {
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    stock: product.stock,
                    image: product.image,
                  },
                })
              }
            >
              <ShoppingBag className="size-5" />
              Add to Cart
            </Button>

            <Button
              asChild
              variant="outline"
              className="rounded-full h-12 px-8"
            >
              <Link to="/cart">View Cart</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
