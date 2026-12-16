import { Leaf, Heart, IceCreamCone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function OurStory() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Side - Image */}
        <div className="relative">
          <div className="absolute -bottom-4 -left-4 w-full h-full bg-strawberry rounded-3xl" />

          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
            <img
              src="/images/our-story.jpg"
              alt="Traditional Italian gelato shop"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div>
          <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
            Our Story
          </p>

          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 leading-tight">
            A little taste of <span className="text-raspberry">Italy.</span>
          </h2>

          <p className="text-chocolate/70 text-lg leading-relaxed mt-6">
            We believe happiness comes in scoops. Our passion for authentic
            Italian gelato inspires everything we create.
          </p>

          <p className="text-chocolate/70 text-lg leading-relaxed mt-4">
            From carefully selected ingredients to traditional recipes, every
            scoop is crafted with care and love.
          </p>

          {/* Brand Values */}
          <div className="space-y-5 mt-8">
            <div className="flex items-center gap-4">
              <div className="bg-pistachio p-3 rounded-full">
                <Leaf className="size-6" />
              </div>
              <span className="font-medium">Real ingredients</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-strawberry p-3 rounded-full">
                <Heart className="size-6 text-raspberry" />
              </div>
              <span className="font-medium">Handcrafted with love</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-pistachio p-3 rounded-full">
                <IceCreamCone className="size-6" />
              </div>
              <span className="font-medium">Authentic Italian recipes</span>
            </div>
          </div>

          <Button asChild className="rounded-full h-12 px-8 mt-8">
            <Link to="/contact">Get to Know Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default OurStory;
