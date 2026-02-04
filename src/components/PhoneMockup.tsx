import { useState, useEffect, useRef } from "react";
import screen1 from "@/assets/screen1.png";
import screen2 from "@/assets/screen2.png";
import screen3 from "@/assets/screen3.png";

const PhoneMockup = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Clone the first image and append to end for infinite loop illusion
  const images = [screen1, screen2, screen3, screen1];

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
      setIsTransitioning(true);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Reset the index if it goes out of bounds (safety check)
    if (currentIndex > images.length - 1) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }

    // If we've reached the end (clone), wait for transition then reset
    if (currentIndex === images.length - 1) {
      timeoutRef.current = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(0);
      }, 1000); // Wait for 1000ms transition to finish
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, images.length]);

  return (
    <div className="relative animate-float mx-auto">
      {/* Phone frame */}
      <div className="relative w-[300px] h-[600px] bg-[#0f0f0f] rounded-[3rem] p-3 shadow-2xl shadow-xl shadow-black/20 ring-1 ring-white/10">
        {/* Inner bezel */}
        <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative flex flex-col">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#0f0f0f] rounded-b-2xl z-20 pointer-events-none" />

          {/* Screen - Swipeable Area */}
          <div className="w-full h-full bg-white relative overflow-hidden">
            <div
              className="flex w-full h-full"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
                transition: isTransitioning ? 'transform 1000ms cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none'
              }}
            >
              {images.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Screen ${index + 1}`}
                  className="w-full h-full object-cover flex-shrink-0"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
    </div>
  );
};

export default PhoneMockup;
