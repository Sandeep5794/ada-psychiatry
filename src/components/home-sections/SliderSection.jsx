"use client";
import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { HERO_SLIDES } from "@/data/slider";
import GradientButton from "../common/ui-items/GradientButton";
import CarouselDots from "../common/slider/EmblaCarouselDotButton";

const SliderSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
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
    <section className="relative w-full slider-section">
      <div className="relative w-full overflow-hidden h-150 md:h-175 bg-brand-cream">
        {/* Embla Viewport */}
        <div className="w-full h-full" ref={emblaRef}>
          {/* Embla Container */}
          <div className="flex h-full">
            {HERO_SLIDES.map((slide) => (
              /* Embla Slide */
              <div
                key={slide.id}
                className="relative flex-[0_0_100%] min-w-0 h-full md:px-24 px-6"
              >
                {/* Background image wrapper */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image.src})` }}
                >
                  <div className="absolute inset-0 bg-black/40" />
                </div>

                {/* Content Box */}
                <div className="relative max-w-116 h-full text-white z-10 flex flex-col justify-center">
                  <div className="mb-10">
                    <h1 className="md:text-[48px] text-2xl font-semibold font-display uppercase">
                      {slide.title}
                    </h1>
                    <p className="md:text-xl text-base font-display font-medium mb-1.5">{slide.subtitle}</p>
                    <p className="text-white font-heading md:text-xl text-base">
                      {slide.description}
                    </p>
                  </div>
                  <div>
                    <GradientButton title={slide.ctaLabel} href={slide.ctaHref} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Navigation Dots */}
        <CarouselDots
             scrollSnaps={scrollSnaps}
            selectedIndex={selectedIndex}
            onDotClick={scrollTo}
            className="absolute bottom-8 left-6 md:left-24 z-20"
          />
      </div>
    </section>
  );
};

export default SliderSection;
