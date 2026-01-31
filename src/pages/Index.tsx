import { Bell, Plus, BellRing, CheckCircle2 } from "lucide-react";
import WaitlistForm from "@/components/WaitlistForm";
import PhoneMockup from "@/components/PhoneMockup";
import FeatureItem from "@/components/FeatureItem";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Bill Alarm</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-up">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Never miss a bill
                  <span className="block text-primary">again</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-md">
                  Smart reminders that help you stay on top of every payment. 
                  Simple, reliable, stress-free.
                </p>
              </div>

              {/* Waitlist Form */}
              <div className="space-y-3">
                <WaitlistForm />
                <p className="text-sm text-muted-foreground">
                  Join 2,000+ people waiting for early access
                </p>
              </div>

              {/* Features */}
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
      <footer className="py-8 px-6 border-t border-border/50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Bell className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm text-foreground">Bill Alarm</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Bill Alarm. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
