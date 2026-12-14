import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, UserRound, IceCreamCone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

function Navbar() {
  const { token, user } = useAuth();
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-cream border-b border-chocolate/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <IceCreamCone className="size-8 text-raspberry" />

          <span className="font-heading text-2xl font-bold text-raspberry">
            Gelato Bliss.
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <Link to="/" className="hover:text-raspberry transition-colors">
            Home
          </Link>

          <Link
            to="/products"
            className="hover:text-raspberry transition-colors"
          >
            Our Flavours
          </Link>

          <Link
            to="/contact"
            className="hover:text-raspberry transition-colors"
          >
            Contact
          </Link>

          {token && user?.role === "admin" && (
            <Link
              to="/admin"
              className="hover:text-raspberry transition-colors"
            >
              Admin
            </Link>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {!token && (
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/login"
                className="flex items-center gap-1 hover:text-raspberry"
              >
                <UserRound className="size-5" />
                <span className="text-sm">Login</span>
              </Link>

              <Link to="/register" className="text-sm hover:text-raspberry">
                Register
              </Link>
            </div>
          )}

          {/* Shopping Cart */}
          <Link
            to="/cart"
            className="relative hover:text-raspberry"
            aria-label={`Shopping cart, ${totalItems} items`}
          >
            <ShoppingBag className="size-6" />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-raspberry text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Order Button */}
          <Button
            asChild
            className="hidden sm:inline-flex rounded-full px-6 h-10"
          >
            <Link to="/products">Order Now</Link>
          </Button>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-chocolate/10 px-6 py-5 flex flex-col gap-4">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>

          <Link to="/products" onClick={() => setIsMenuOpen(false)}>
            Our Flavours
          </Link>

          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </Link>

          {!token && (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>

              <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                Register
              </Link>
            </>
          )}

          {token && user?.role === "admin" && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
              Admin
            </Link>
          )}

          <Button asChild className="rounded-full h-10">
            <Link to="/products" onClick={() => setIsMenuOpen(false)}>
              Order Now
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
