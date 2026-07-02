"use client";
import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { TESTIMONIALS } from "@/data/testimonials";
import Image from "next/image";
import CarouselDots from "../common/slider/EmblaCarouselDotButton";
import HomeSectionHeading from "../common/cards/HomeSectionHeading";

const TestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    startIndex: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(1);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="testimonials-section bg-brand-cream md:py-16 py-8 md:px-0 px-6 overflow-hidden">
      <div className="w-full">
        <HomeSectionHeading title={`What Our Patients Are Saying`} />

        <div className="relative w-full">
          <div className="overflow-hidden w-full mb-8" ref={emblaRef}>
            <div className="flex gap-6 px-[10%]">
              {TESTIMONIALS.map((review, index) => (
                <div
                  key={review.id || index}
                  className="flex-[0_0_80%] md:flex-[0_0_50%] lg:flex-[0_0_40%] min-w-0 transition-opacity duration-300"
                  style={{
                    opacity: index === selectedIndex ? 1 : 0.5,
                  }}
                >
                  {/* Review Card Layout */}
                  <div className="bg-[#F7EED9] rounded-[24px] h-full flex flex-col justify-between overflow-hidden">
                    <div className="md:p-14 p-7 md:pt-30 pt-15">
                      <span className="md:text-[140px] text-[70px] font-display text-brand-gold absolute top-0 block mb-4">
                        “
                      </span>
                      <p className="text-[#1B1B1B] md:text-2xl text-base leading-relaxed mb-6">
                        {review.quote}
                      </p>
                    </div>

                    <div className="flex items-center justify-center py-7 gap-4 border-t pt-4 bg-[#C18C2C]">
                      <div className="w-14 h-14 rounded-full">
                        <Image
                          src={review.avatar.src}
                          alt={review.avatar.alt || "Patient avatar"}
                          width={60}
                          height={60}
                          className="rounded-full object-cover w-full h-full"
                        />
                      </div>
                      <div className="text-left text-white">
                        <p className="font-bold text-white md:text-xl text-base">
                          {review.name}
                        </p>
                        <p className="text-base text-white">{review.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <CarouselDots
            scrollSnaps={scrollSnaps}
            selectedIndex={selectedIndex}
            onDotClick={scrollTo}
            className="mt-6"
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
