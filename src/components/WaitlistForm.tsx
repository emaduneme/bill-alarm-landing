import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const WaitlistForm = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast.success("You're on the list! We'll be in touch soon.");
    setEmail("");
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center w-full max-w-sm">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-14 pr-32 pl-6 bg-white border-2 border-slate-100 rounded-full text-foreground placeholder:text-muted-foreground focus-visible:ring-primary focus-visible:border-primary shadow-sm transition-all"
      />
      <Button
        type="submit"
        disabled={isLoading}
        className="absolute right-1.5 h-11 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full transition-all duration-200"
      >
        {isLoading ? "Joining..." : "Join waitlist"}
      </Button>
    </form>
  );
};

export default WaitlistForm;
