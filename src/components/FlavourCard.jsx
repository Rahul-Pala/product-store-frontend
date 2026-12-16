import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

function FlavourCard({ name, description, price, image }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col">
      {/* Image */}
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading text-2xl font-bold">{name}</h3>

        <p className="text-chocolate/70 mt-2">{description}</p>

        <div className="mt-auto pt-6 flex items-center justify-between">
          <span className="text-raspberry text-xl font-bold">
            ${price.toFixed(2)}
          </span>

          <Button asChild className="rounded-full">
            <Link to="/products">Explore</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default FlavourCard;
