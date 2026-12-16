import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, LoaderCircle } from "lucide-react";
import FlavourCard from "./FlavourCard";
import OurStory from "./OurStory";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import CallToAction from "./CallToAction";
import useFetch from "../hooks/useFetch";

function HomePage() {
  const {
    data: featuredFlavours,
    loading,
    error,
  } = useFetch(
    `${import.meta.env.VITE_API_URL}/products?limit=3&sortBy=id&order=asc`,
  );

  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 motion-reduce:animate-none">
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

          {/* Hero Image */}
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 motion-reduce:animate-none">
            <div className="absolute -top-4 -right-4 w-full h-full bg-pistachio rounded-3xl" />

            <div className="relative rounded-3xl aspect-square overflow-hidden shadow-xl group">
              <img
                src="/images/gelato-hero.jpg"
                alt="Delicious handcrafted gelato"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="absolute bottom-6 -left-3 sm:-left-6 bg-white rounded-2xl shadow-lg px-6 py-4">
              <p className="font-heading text-3xl font-bold text-raspberry">
                100%
              </p>

              <p className="text-sm text-chocolate/70">Made with love</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Flavours */}
      <section className="bg-strawberry/30 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
              A little scoop of happiness
            </p>

            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4">
              Discover our favourites
            </h2>

            <p className="text-chocolate/70 mt-4 text-lg">
              Handcrafted flavours you'll fall in love with.
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center gap-4 py-12">
              <LoaderCircle className="size-10 animate-spin text-raspberry" />
              <p className="text-chocolate/70">Loading delicious flavours...</p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="text-center bg-red-50 text-red-700 rounded-2xl p-6">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && featuredFlavours?.length === 0 && (
            <p className="text-center text-chocolate/70 py-12">
              New flavours coming soon!
            </p>
          )}

          {/* Featured Product Grid */}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredFlavours?.map((flavour) => (
                <FlavourCard
                  key={flavour.id}
                  name={flavour.name}
                  description={flavour.description}
                  price={Number(flavour.price)}
                  image={flavour.image || "/images/gelato-hero.jpg"}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              className="rounded-full h-12 px-8"
            >
              <Link to="/products">
                View All Flavours
                <ArrowRight className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <OurStory />

      <WhyChooseUs />

      <Testimonials />

      <CallToAction />
    </main>
  );
}

export default HomePage;
