import useCart from "../hooks/useCart";
import CheckoutButton from "./CheckoutButton";

function CartPage() {
  const { cart, dispatch, totalPrice, totalItems } = useCart();

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <p>Price: ${item.price}</p>

          <p>Quantity: {item.quantity}</p>

          <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>

          <button
            disabled={item.quantity >= item.stock}
            onClick={() =>
              dispatch({
                type: "INCREASE_QUANTITY",
                payload: item.id,
              })
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch({
                type: "DECREASE_QUANTITY",
                payload: item.id,
              })
            }
          >
            -
          </button>

          <button
            onClick={() =>
              dispatch({
                type: "REMOVE_FROM_CART",
                payload: item.id,
              })
            }
          >
            Remove
          </button>

          <CheckoutButton item={item} />

          <hr />
        </div>
      ))}

      <h3>Total Items: {totalItems}</h3>

      <h3>Total Price: ${totalPrice.toFixed(2)}</h3>

      {cart.length > 0 && (
        <button
          onClick={() =>
            dispatch({
              type: "CLEAR_CART",
            })
          }
        >
          Clear Cart
        </button>
      )}
    </div>
  );
}

export default CartPage;
