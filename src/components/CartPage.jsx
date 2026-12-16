import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import CheckoutButton from "./CheckoutButton";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus, Minus, Trash2, ArrowLeft } from "lucide-react";

function CartPage() {
  const { cart, dispatch, totalPrice, totalItems } = useCart();

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
      {/* Page Heading */}
      <div className="text-center mb-12">
        <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
          Your sweet selections
        </p>

        <h1 className="font-heading text-5xl md:text-6xl font-bold mt-4">
          Shopping Cart
        </h1>
      </div>

      {/* Empty Cart */}
      {cart.length === 0 && (
        <div className="text-center py-16">
          <ShoppingBag className="size-20 text-raspberry/40 mx-auto mb-6" />

          <h2 className="font-heading text-3xl font-bold">
            Your cart is empty
          </h2>

          <p className="text-chocolate/70 mt-4">
            Let's find something delicious!
          </p>

          <Button asChild className="rounded-full h-12 px-8 mt-8">
            <Link to="/products">Explore Flavours</Link>
          </Button>
        </div>
      )}

      {cart.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white border rounded-3xl p-5 flex flex-col sm:flex-row gap-6"
              >
                <img
                  src={item.image || "/images/gelato-hero.jpg"}
                  alt={item.name}
                  className="w-full sm:w-32 aspect-square object-cover rounded-2xl"
                />

                <div className="flex-1">
                  <h2 className="font-heading text-2xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-raspberry font-semibold mt-2">
                    ${Number(item.price).toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-4">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Decrease quantity"
                      className="rounded-full"
                      onClick={() =>
                        dispatch({
                          type: "DECREASE_QUANTITY",
                          payload: item.id,
                        })
                      }
                    >
                      <Minus className="size-4" />
                    </Button>

                    <span className="font-semibold">{item.quantity}</span>

                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Increase quantity"
                      className="rounded-full"
                      disabled={item.quantity >= item.stock}
                      onClick={() =>
                        dispatch({
                          type: "INCREASE_QUANTITY",
                          payload: item.id,
                        })
                      }
                    >
                      <Plus className="size-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Remove item"
                      className="text-red-600"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: item.id,
                        })
                      }
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
                    <p className="font-bold">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <CheckoutButton item={item} />
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap justify-between items-center gap-4">
              <Link
                to="/products"
                className="flex items-center gap-2 text-raspberry"
              >
                <ArrowLeft className="size-4" />
                Continue Shopping
              </Link>

              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => dispatch({ type: "CLEAR_CART" })}
              >
                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white border rounded-3xl p-8 h-fit lg:sticky lg:top-28">
            <h2 className="font-heading text-2xl font-bold">Order Summary</h2>

            <div className="flex justify-between mt-6 text-chocolate/70">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between mt-4 text-chocolate/70">
              <span>Subtotal</span>
              <span>${Number(totalPrice).toFixed(2)}</span>
            </div>

            <div className="border-t mt-6 pt-6 flex justify-between items-center">
              <span className="text-lg font-bold">Total</span>

              <span className="text-raspberry text-3xl font-bold">
                ${Number(totalPrice).toFixed(2)}
              </span>
            </div>

            <p className="text-sm text-chocolate/60 mt-6">
              Place your order using the button next to each item.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default CartPage;
