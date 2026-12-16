import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  UserRound,
  IceCreamCone,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

function Navbar() {
  const { token, user, setToken, setUser } = useAuth();
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    setIsMenuOpen(false);
    navigate("/");
  };

  const links = [
    { name: "Home", path: "/" },
    { name: "Our Flavours", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  if (token && user?.role === "admin") {
    links.push({ name: "Admin", path: "/admin" });
  }

  return (
    <nav className="sticky top-0 z-50 bg-cream border-b border-chocolate/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2 shrink-0"
        >
          <IceCreamCone className="size-8 text-raspberry" />

          <span className="font-heading text-xl sm:text-2xl font-bold text-raspberry">
            Gelato Bliss.
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 font-medium text-sm">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="hover:text-raspberry transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-1 text-sm hover:text-raspberry"
                >
                  <UserRound className="size-5" />
                  Login
                </Link>

                <Link to="/register" className="text-sm hover:text-raspberry">
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm hover:text-raspberry"
              >
                <LogOut className="size-5" />
                Logout
              </button>
            )}
          </div>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            onClick={() => setIsMenuOpen(false)}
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

          <Button
            asChild
            className="hidden xl:inline-flex rounded-full px-6 h-10"
          >
            <Link to="/products">Order Now</Link>
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-chocolate/10 px-6 py-5 flex flex-col gap-5">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-raspberry"
            >
              {link.name}
            </Link>
          ))}

          {!token ? (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>

              <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-raspberry"
            >
              <LogOut className="size-5" />
              Logout
            </button>
          )}

          <Button asChild className="rounded-full h-11">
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
