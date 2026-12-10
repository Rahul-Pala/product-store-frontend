import { useReducer } from "react";
import { CartContext } from "./CartContext";
import cartReducer from "../reducers/cartReducer";

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, totalPrice, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
