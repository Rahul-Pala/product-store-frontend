import { Link } from "react-router-dom";

function ProductCard({ id, name, price, stock }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Price: ${price}</p>
      <p>Available Stock: {stock}</p>
      <p>Total stock value: ${price * stock}</p>

      <Link to={`/products/${id}`}>View Details</Link>
    </div>
  );
}

export default ProductCard;

