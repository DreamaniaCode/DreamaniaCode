import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container py-12 px-4 md:px-6">
                <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
                <div className="prose dark:prose-invert max-w-none">
                    <p>Last updated: February 10, 2026</p>
                    <p>
                        At Dreamania Code, we respect your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                    </p>

                    <h2>1. Information We Collect</h2>
                    <p>
                        We may collect personal information such as your name, email address, and phone number when you voluntarily provide it to us through our contact forms or lead generation inputs.
                    </p>

                    <h2>2. How We Use Your Information</h2>
                    <p>
                        We use the information we collect to:
                    </p>
                    <ul>
                        <li>Respond to your inquiries and provide customer support.</li>
                        <li>Send you information about our services.</li>
                        <li>Improve our website and services.</li>
                    </ul>

                    <h2>3. Data Protection</h2>
                    <p>
                        We implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.
                    </p>

                    <h2>4. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at contact@dreamaniacode.com.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
