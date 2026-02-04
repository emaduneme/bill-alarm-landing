import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Terms = () => {
    return (
        <div className="min-h-screen bg-background py-20 px-6">
            <div className="max-w-3xl mx-auto space-y-8">
                <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </Link>

                <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
                <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
                    <section>
                        <h2 className="text-2xl font-semibold mb-3">1. Acceptance of Terms</h2>
                        <p className="text-muted-foreground/90">
                            By accessing or using Bill Alarm, you agree to be bound by these Terms of Service. If you do not agree, do not use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">2. Use of Service</h2>
                        <p className="text-muted-foreground/90">
                            You agree to use Bill Alarm only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">3. Limitation of Liability</h2>
                        <p className="text-muted-foreground/90">
                            Bill Alarm is provided "as is" without warranties of any kind. We are not liable for any damages arising from your use of the service.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Terms;
