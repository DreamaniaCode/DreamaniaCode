import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function TermsOfService() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container py-12 px-4 md:px-6">
                <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
                <div className="prose dark:prose-invert max-w-none">
                    <p>Last updated: February 10, 2026</p>

                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
                    </p>

                    <h2>2. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials (information or software) on Dreamania Code's website for personal, non-commercial transitory viewing only.
                    </p>

                    <h2>3. Disclaimer</h2>
                    <p>
                        The materials on Dreamania Code's website are provided on an 'as is' basis. Dreamania Code makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>

                    <h2>4. Limitations</h2>
                    <p>
                        In no event shall Dreamania Code or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Dreamania Code's website.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
