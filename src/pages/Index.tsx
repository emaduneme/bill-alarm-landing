import { Bell, Plus, BellRing, CheckCircle2 } from "lucide-react";
import WaitlistForm from "@/components/WaitlistForm";
import PhoneMockup from "@/components/PhoneMockup";
import FeatureItem from "@/components/FeatureItem";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden flex flex-col">
      {/* Navigation */}
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-start px-8 py-6">
        <nav className="bg-background/60 backdrop-blur-lg border border-white/10 rounded-full w-[600px] px-8 py-3 flex items-center justify-start gap-4 shadow-lg ring-1 ring-black/5">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-inner">
            <Bell className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground tracking-tight pr-2">Bill Alarm</span>
        </nav>
      </div>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-32">
        <div className="max-w-5xl w-full mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Content */}
            <div className="space-y-10 animate-fade-up">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-[1.1] tracking-tight">
                  Never miss a bill <br />
                  <span className="text-primary">again</span>
                </h1>

                <p className="text-lg text-muted-foreground max-w-sm leading-relaxed">
                  Smart reminders that help you stay on top of every payment.
                  Simple, reliable, stress-free.
                </p>
              </div>

              {/* Waitlist Form */}
              <div className="space-y-4">
                <WaitlistForm />
                <p className="text-sm text-muted-foreground pl-1">
                  Join 2,000+ people waiting for early access
                </p>
              </div>

              {/* Features - Restored to Left Column as per original copy/design */}
              <div className="space-y-4 pt-4">
                <FeatureItem
                  icon={Plus}
                  title="Add your bills"
                  description="Takes only 2 minutes to get organized"
                />
                <FeatureItem
                  icon={BellRing}
                  title="Get reminders"
                  description="Alerts 7, 3, and 1 day before due"
                />
                <FeatureItem
                  icon={CheckCircle2}
                  title="Mark them paid"
                  description="Clear dashboard, peace of mind"
                />
              </div>
            </div>

            {/* Right Content - Phone Mockup */}
            <div className="flex justify-center lg:justify-end">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>© 2026 Bill Alarm.</span>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
