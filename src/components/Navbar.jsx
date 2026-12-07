import { Link } from "react-router-dom";

function Navbar({ token }) {
  return (
    <nav>
      <h1>Product Store</h1>

      <Link to="/">Home</Link>
      {" | "}
      <Link to="/products">Products</Link>

      {!token && (
        <>
          {" | "}
          <Link to="/login">Login</Link>
          {" | "}
          <Link to="/register">Register</Link>
        </>
      )}

      {token && (
        <>
          {" | "}
          <Link to="/admin">Admin</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
