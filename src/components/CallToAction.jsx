import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, IceCreamCone } from "lucide-react";

function CallToAction() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
      <div className="relative overflow-hidden bg-raspberry text-white rounded-3xl px-6 py-16 md:py-20 text-center">
        <IceCreamCone className="absolute -left-12 -bottom-12 size-64 opacity-10 rotate-12" />
        <IceCreamCone className="absolute -right-12 -top-12 size-64 opacity-10 -rotate-12" />

        <div className="relative">
          <p className="uppercase tracking-widest text-sm font-semibold">
            Life is sweeter with gelato
          </p>

          <h2 className="font-heading text-4xl md:text-6xl font-bold mt-5">
            Ready for a little happiness?
          </h2>

          <p className="text-white/80 text-lg mt-5 max-w-xl mx-auto">
            Discover your new favourite flavour and treat yourself to something
            delicious today.
          </p>

          <Button
            asChild
            className="bg-cream text-raspberry hover:bg-strawberry rounded-full h-12 px-8 mt-8"
          >
            <Link to="/products">
              Explore Our Flavours
              <ArrowRight className="size-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
