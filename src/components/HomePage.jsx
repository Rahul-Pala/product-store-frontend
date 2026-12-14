import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function HomePage() {
  return (
    <main>
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div>
            <p className="text-raspberry uppercase tracking-widest text-sm font-semibold mb-5">
              Handcrafted with love
            </p>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Happiness in every <span className="text-raspberry">scoop.</span>
            </h1>

            <p className="text-lg text-chocolate/70 mt-6 max-w-lg leading-relaxed">
              Discover handcrafted Italian gelato made with real ingredients and
              a little magic.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button asChild className="rounded-full h-12 px-8">
                <Link to="/products">
                  Explore Flavours
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-strawberry rounded-3xl aspect-square flex items-center justify-center">
            <span className="text-9xl">🍦</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
