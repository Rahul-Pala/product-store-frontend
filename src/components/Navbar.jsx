import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

function Navbar() {
  const { token, user } = useAuth();

  const { totalItems } = useCart();

  return (
    <nav>
      <h1>Product Store</h1>

      <Link to="/">Home</Link>
      {" | "}

      <Link to="/products">Products</Link>
      {" | "}

      <Link to="/cart">Cart ({totalItems})</Link>

      {!token && (
        <>
          {" | "}
          <Link to="/login">Login</Link>
          {" | "}
          <Link to="/register">Register</Link>
        </>
      )}

      {token && user?.role === "admin" && (
        <>
          {" | "}
          <Link to="/admin">Admin</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
