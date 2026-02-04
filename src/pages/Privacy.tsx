import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Privacy = () => {
    return (
        <div className="min-h-screen bg-background py-20 px-6">
            <div className="max-w-3xl mx-auto space-y-8">
                <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </Link>

                <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
                <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
                    <section>
                        <h2 className="text-2xl font-semibold mb-3">1. Information We Collect</h2>
                        <p className="text-muted-foreground/90">
                            We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact us for support. This includes your email address and any bill details you choose to input.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">2. How We Use Your Information</h2>
                        <p className="text-muted-foreground/90">
                            We use the information we collect to operate, maintain, and improve our services, such as sending you bill reminders and notifications.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">3. Data Security</h2>
                        <p className="text-muted-foreground/90">
                            We implement reasonable security measures to protect your information from unauthorized access, loss, or misuse. However, no data transmission over the internet is 100% secure.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
