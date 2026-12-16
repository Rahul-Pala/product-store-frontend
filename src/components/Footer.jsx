import { Link } from "react-router-dom";
import { IceCreamCone, MapPin, Phone, Mail, Clock } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-chocolate text-cream">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <IceCreamCone className="size-8 text-strawberry" />
              <span className="font-heading text-2xl font-bold">
                Gelato Bliss.
              </span>
            </Link>

            <p className="text-cream/70 mt-5 leading-relaxed">
              Handcrafted Italian gelato made with real ingredients and a little
              magic.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3 text-cream/70">
              <Link to="/" className="hover:text-white">
                Home
              </Link>
              <Link to="/products" className="hover:text-white">
                Our Flavours
              </Link>
              <Link to="/contact" className="hover:text-white">
                Contact Us
              </Link>
              <Link to="/cart" className="hover:text-white">
                Shopping Cart
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-5">Visit Us</h3>

            <div className="space-y-4 text-cream/70">
              <div className="flex items-center gap-3">
                <MapPin className="size-5 shrink-0" />
                <span>Melbourne, Victoria</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="size-5 shrink-0" />
                <span>Phone coming soon</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-5 shrink-0" />
                <span>Email coming soon</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-5">
              Opening Hours
            </h3>

            <div className="flex items-start gap-3 text-cream/70">
              <Clock className="size-5 shrink-0" />

              <div className="space-y-3">
                <p>
                  Monday – Friday
                  <br />
                  11am – 10pm
                </p>
                <p>
                  Saturday – Sunday
                  <br />
                  10am – 11pm
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cream/20 mt-12 pt-6 text-center text-sm text-cream/60">
          © {new Date().getFullYear()} Gelato Bliss. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
