import Link from 'next/link';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Terms of Service</h1>
                <p className="text-muted-foreground mb-12">Last updated: December 2024</p>

                <div className="space-y-8 text-muted-foreground">
                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using Onyx AI ("the Service"), you agree to be bound by these Terms of Service.
                            If you do not agree to these terms, please do not use the Service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">2. Description of Service</h2>
                        <p>
                            Onyx AI provides AI-powered educational tools including study pack generation, document building,
                            and learning resources. The Service is provided "as is" and we reserve the right to modify or
                            discontinue features at any time.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">3. User Accounts</h2>
                        <p>
                            You are responsible for maintaining the confidentiality of your account credentials and for all
                            activities that occur under your account. You must notify us immediately of any unauthorized use.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">4. Acceptable Use</h2>
                        <p className="mb-3">You agree not to:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Use the Service for any illegal purpose</li>
                            <li>Upload content that infringes on intellectual property rights</li>
                            <li>Attempt to gain unauthorized access to our systems</li>
                            <li>Use automated tools to scrape or abuse the Service</li>
                            <li>Share your account credentials with others</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">5. Content Ownership</h2>
                        <p>
                            You retain ownership of content you upload to the Service. By uploading content, you grant us
                            a license to process it for the purpose of providing our services. Generated content is provided
                            for your personal educational use.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">6. Subscription and Billing</h2>
                        <p>
                            Paid subscriptions are billed in advance on a monthly basis. You may cancel at any time, and
                            cancellation will take effect at the end of your current billing period. Refunds are provided
                            at our discretion.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">7. Limitation of Liability</h2>
                        <p>
                            Onyx AI is provided without warranties of any kind. We are not liable for any damages arising
                            from your use of the Service, including but not limited to direct, indirect, incidental, or
                            consequential damages.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">8. Changes to Terms</h2>
                        <p>
                            We may update these Terms from time to time. We will notify you of significant changes by email
                            or through the Service. Continued use after changes constitutes acceptance of the new Terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">9. Contact</h2>
                        <p>
                            For questions about these Terms, please{' '}
                            <Link href="/contact" className="text-primary hover:underline">contact us</Link>.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
}
