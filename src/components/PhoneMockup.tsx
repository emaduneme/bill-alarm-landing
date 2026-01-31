import appScreenshot from "@/assets/app-screenshot.png";

const PhoneMockup = () => {
  return (
    <div className="relative animate-float">
      {/* Phone frame */}
      <div className="relative w-[280px] h-[580px] bg-foreground rounded-[3rem] p-2 shadow-2xl shadow-foreground/20">
        {/* Inner bezel */}
        <div className="w-full h-full bg-foreground rounded-[2.5rem] overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground rounded-b-2xl z-10" />
          
          {/* Screen */}
          <div className="w-full h-full rounded-[2.3rem] overflow-hidden">
            <img
              src={appScreenshot}
              alt="Bill Alarm App"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
    </div>
  );
};

export default PhoneMockup;
