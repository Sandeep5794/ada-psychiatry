"use client";

const CarouselDots = ({
  scrollSnaps,
  selectedIndex,
  onDotClick,
  className = "",
}) => {
  return (
    <div className={`flex justify-center space-x-2 ${className}`}>
      {scrollSnaps.map((_, index) => (
        <button
          key={index}
          onClick={() => onDotClick(index)}
          className={`h-4 w-4 cursor-pointer bg-no-repeat bg-center transition-all duration-300 rounded-full ${
            index === selectedIndex
              ? "bg-[url('/assets/images/fill-star.svg')]"
              : "bg-[url('/assets/images/empty-star.svg')]"
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default CarouselDots;