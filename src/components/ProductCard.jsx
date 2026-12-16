import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ArrowRight } from "lucide-react";

function ProductCard({ id, name, price, stock, image }) {
  const { dispatch } = useCart();

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-chocolate/10 hover:shadow-xl transition-shadow duration-300 group flex flex-col">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image || "/images/gelato-hero.jpg"}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span
          className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
            stock > 0
              ? "bg-pistachio text-chocolate"
              : "bg-red-100 text-red-700"
          }`}
        >
          {stock > 0 ? "In Stock" : "Sold Out"}
        </span>
      </div>

      {/* Product Information */}
      <div className="p-6 flex flex-col flex-1">
        <h2 className="font-heading text-2xl font-bold">{name}</h2>

        <p className="text-raspberry text-2xl font-bold mt-3">
          ${Number(price).toFixed(2)}
        </p>

        <p className="text-chocolate/60 text-sm mt-2">
          {stock > 0 ? `${stock} available` : "Currently unavailable"}
        </p>

        <div className="mt-auto pt-6 flex flex-col gap-3">
          <Button
            className="rounded-full h-11 w-full"
            disabled={stock <= 0}
            onClick={() =>
              dispatch({
  type: "ADD_TO_CART",
  payload: {
    id,
    name,
    price: Number(price),
    stock,
    image,
  },
})
            }
          >
            <ShoppingBag className="size-4" />
            Add to Cart
          </Button>

          <Button
            asChild
            variant="outline"
            className="rounded-full h-11 w-full"
          >
            <Link to={`/products/${id}`}>
              View Details
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
