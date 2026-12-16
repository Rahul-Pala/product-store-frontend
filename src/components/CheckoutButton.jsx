import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";
import { Button } from "@/components/ui/button";
import { LoaderCircle, ShoppingBag } from "lucide-react";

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
      const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: item.id,
          quantity: item.quantity,
        }),
      });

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
    <Button
      onClick={handleCheckout}
      disabled={loading}
      className="rounded-full px-6 h-10"
    >
      {loading ? (
        <LoaderCircle className="size-4 animate-spin" />
      ) : (
        <ShoppingBag className="size-4" />
      )}

      {loading ? "Placing order..." : "Place Order"}
    </Button>
  );
}

export default CheckoutButton;
