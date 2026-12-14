import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

function CheckoutButton({ item }) {
  const { token } = useAuth();
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    const confirmed = window.confirm(
      `Place order for ${item.quantity} x ${item.name}?`,
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://product-mysql-api-production.up.railway.app/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            productId: item.id,
            quantity: item.quantity,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Failed to place order");
      }

      dispatch({
        type: "REMOVE_FROM_CART",
        payload: item.id,
      });

      alert("Order placed successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={loading}>
      {loading ? "Placing order..." : "Place Order"}
    </button>
  );
}

export default CheckoutButton;
