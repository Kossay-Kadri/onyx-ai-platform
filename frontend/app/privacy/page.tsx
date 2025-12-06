import Link from 'next/link';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-onyx-950">
            {/* Header */}
            <header className="border-b border-border">
                <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text">Onyx AI</span>
                    </Link>
                    <Link href="/" className="text-muted-foreground hover:text-white flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </Link>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-4xl mx-auto px-6 py-16">
                <h1 className="text-4xl font-bold text-white mb-2">Privacy Policy</h1>
                <p className="text-muted-foreground mb-12">Last updated: December 2024</p>

                <div className="space-y-8 text-muted-foreground">
                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
                        <p className="mb-3">We collect information you provide directly:</p>
                        <ul className="list-disc list-inside space-y-1 mb-3">
                            <li>Account information (name, email, password)</li>
                            <li>Profile information (education, skills, experience)</li>
                            <li>Uploaded documents and course materials</li>
                            <li>Usage data and preferences</li>
                        </ul>
                        <p>
                            We also automatically collect certain information when you use our Service, including IP address,
                            browser type, device information, and usage patterns.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
                        <p className="mb-3">We use your information to:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Provide and improve our services</li>
                            <li>Process your uploaded content to generate study materials</li>
                            <li>Personalize your experience</li>
                            <li>Communicate with you about updates and features</li>
                            <li>Ensure security and prevent fraud</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">3. Data Storage and Security</h2>
                        <p>
                            Your data is stored securely using industry-standard encryption. Uploaded documents are processed
                            to generate study materials and may be temporarily cached for performance. We implement appropriate
                            technical measures to protect your personal information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">4. AI Processing</h2>
                        <p>
                            Your uploaded content is processed by AI systems to generate study packs. This processing is
                            done securely and your content is not used to train our AI models without explicit consent.
                            Generated content is associated with your account and not shared publicly.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">5. Third-Party Services</h2>
                        <p>
                            We use third-party services for authentication (Google, Discord, GitHub), payment processing (Stripe),
                            and analytics. These services have their own privacy policies and we encourage you to review them.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">6. Your Rights</h2>
                        <p className="mb-3">You have the right to:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Access your personal data</li>
                            <li>Correct inaccurate information</li>
                            <li>Delete your account and associated data</li>
                            <li>Export your data in a portable format</li>
                            <li>Opt out of marketing communications</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">7. Cookies</h2>
                        <p>
                            We use cookies and similar technologies to maintain your session, remember preferences, and
                            analyze Service usage. You can control cookie settings through your browser.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">8. Contact</h2>
                        <p>
                            For privacy-related questions, please{' '}
                            <Link href="/contact" className="text-primary hover:underline">contact us</Link>{' '}
                            or email privacy@onyx-ai.com.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
}
