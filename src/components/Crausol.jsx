import { useState, useEffect, useRef } from "react";
import image1 from "../assets/car7.jpg";
import image2 from "../assets/car8.jpg";
import image3 from "../assets/car9.jpg";
import image4 from "../assets/car10.jpg";
import image5 from "../assets/car11.jpg";

const Crausol = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dragStart, setDragStart] = useState(null);
  const [dragEnd, setDragEnd] = useState(null);
  const sliderRef = useRef(null);

  const slides = [
    { id: 1, img: image1 },
    { id: 2, img: image2 },
    { id: 3, img: image3 },
    { id: 4, img: image4 },
    { id: 5, img: image5 },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // --- Touch/Mouse Swipe Logic ---
  const handleDragStart = (e) => {
    setDragStart(e.clientX || e.touches[0].clientX);
  };

  const handleDragMove = (e) => {
    setDragEnd(e.clientX || e.touches[0].clientX);
  };

  const handleDragEnd = () => {
    if (!dragStart || !dragEnd) return;

    const difference = dragStart - dragEnd;

    if (difference > 50) nextSlide();
    if (difference < -50) prevSlide();

    setDragStart(null);
    setDragEnd(null);
  };

  return (
    <div
      ref={sliderRef}
      className="relative w-full h-56 sm:h-72 md:h-96 lg:h-[500px] overflow-hidden bg-black"
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* SLIDES */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.img}
              className="w-full h-full object-contain bg-black"
            />
          </div>
        ))}
      </div>

      {/* DOTS */}
      <div className="absolute bottom-3 w-full flex justify-center gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-5" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Crausol;
