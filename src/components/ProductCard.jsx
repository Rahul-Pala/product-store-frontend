import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";

function ProductCard({ id, name, price, stock }) {
  const { dispatch } = useCart();

  return (
    <div>
      <h2>{name}</h2>

      <p>Price: ${price}</p>

      <p>Available Stock: {stock}</p>

      <p>Total stock value: ${price * stock}</p>

      <Link to={`/products/${id}`}>View Details</Link>

      <button
        disabled={stock <= 0}
        onClick={() =>
          dispatch({
            type: "ADD_TO_CART",
            payload: { id, name, price, stock },
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
