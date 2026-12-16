import { Leaf, Heart, IceCreamCone, Sparkles } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Leaf,
    title: "Natural Ingredients",
    description: "Carefully selected ingredients for exceptional flavour.",
  },
  {
    id: 2,
    icon: Heart,
    title: "Made with Love",
    description: "Handcrafted with passion and attention to detail.",
  },
  {
    id: 3,
    icon: IceCreamCone,
    title: "Authentic Gelato",
    description: "Inspired by traditional Italian recipes.",
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Something for Everyone",
    description: "Discover a flavour for every occasion.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-pistachio py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
            The Gelato Bliss Difference
          </p>

          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4">
            More than just gelato.
          </h2>

          <p className="text-chocolate/70 text-lg mt-4">
            A little extra happiness in every scoop.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="bg-cream rounded-3xl p-8 text-center group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="bg-strawberry size-16 rounded-full flex items-center justify-center mx-auto group-hover:bg-raspberry transition-colors duration-300">
                  <Icon className="size-8 text-raspberry group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="font-heading text-xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="text-chocolate/70 mt-3 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
