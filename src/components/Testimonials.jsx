import { Star, Quote } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    initials: "SM",
    rating: 5,
    review:
      "Absolutely delicious! The pistachio gelato is so creamy and full of flavour.",
  },
  {
    id: 2,
    name: "James L.",
    initials: "JL",
    rating: 5,
    review:
      "Such a beautiful little gelato shop. The chocolate flavour is incredible!",
  },
  {
    id: 3,
    name: "Priya S.",
    initials: "PS",
    rating: 5,
    review:
      "Our favourite family treat. The strawberry gelato is simply amazing.",
  },
  {
    id: 4,
    name: "Daniel R.",
    initials: "DR",
    rating: 5,
    review:
      "Wonderful flavours and a lovely atmosphere. Can't wait to come back!",
  },
];

function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
          Sweet Words
        </p>

        <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4">
          Loved by gelato lovers.
        </h2>

        <p className="text-chocolate/70 text-lg mt-4">
          A little happiness worth sharing.
        </p>
      </div>

      {/* Testimonials Carousel */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-6xl mx-auto"
      >
        <CarouselContent>
          {testimonials.map((testimonial) => (
            <CarouselItem
              key={testimonial.id}
              className="md:basis-1/2 lg:basis-1/3"
            >
              <div className="bg-white border border-chocolate/10 rounded-3xl p-8 h-full flex flex-col">
                <Quote className="size-10 text-raspberry/30 mb-4" />

                {/* Star Rating */}
                <div
                  className="flex gap-1 mb-4"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({
                    length: testimonial.rating,
                  }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="text-chocolate/80 leading-relaxed italic">
                  "{testimonial.review}"
                </p>

                {/* Customer */}
                <div className="flex items-center gap-4 mt-auto pt-8">
                  <div className="size-12 rounded-full bg-strawberry flex items-center justify-center text-raspberry font-bold">
                    {testimonial.initials}
                  </div>

                  <div>
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <p className="text-sm text-chocolate/60">Sample review</p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <CarouselPrevious className="static translate-x-0 translate-y-0" />
          <CarouselNext className="static translate-x-0 translate-y-0" />
        </div>
      </Carousel>
    </section>
  );
}

export default Testimonials;
