import { useReducer } from "react";

function cartReducer(state, action) {
  if (action.type === "ADD_TO_CART") {
    const existingProduct = state.find((item) => item.id === action.payload.id);

    if (existingProduct) {
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    }

    return [...state, { ...action.payload, quantity: 1 }];
  }

  if (action.type === "REMOVE_FROM_CART") {
    return state.filter((item) => item.id !== action.payload);
  }

  if (action.type === "CLEAR_CART") {
    return [];
  }

  if (action.type === "INCREASE_QUANTITY") {
    return state.map((item) =>
      item.id === action.payload
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  }

  if (action.type === "DECREASE_QUANTITY") {
    return state
      .map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      )
      .filter((item) => item.quantity > 0);
  }

  return state;
}

function CartDemo() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 40 },
    { id: 3, name: "Keyboard", price: 80 },
  ];

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <h2>Shopping Cart</h2>

      <h3>Available Products</h3>

      {products.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} - ${product.price}
          </p>

          <button
            onClick={() =>
              dispatch({
                type: "ADD_TO_CART",
                payload: product,
              })
            }
          >
            Add to Cart
          </button>
        </div>
      ))}

      <hr />

      <h3>Cart Items</h3>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.id}>
          <p>
            {item.name} - ${item.price}
          </p>

          <p>Quantity: {item.quantity}</p>

          <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>

          <button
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
        </div>
      ))}

      <hr />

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

export default CartDemo;
