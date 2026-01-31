import { useState, useEffect } from "react";
import screen1 from "@/assets/screen1.png";
import screen2 from "@/assets/screen2.PNG";
import screen3 from "@/assets/screen3.PNG";

const PhoneMockup = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [screen1, screen2, screen3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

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
              className="flex w-full h-full transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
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
