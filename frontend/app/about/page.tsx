import Link from 'next/link';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function AboutPage() {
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
                <h1 className="text-4xl font-bold text-white mb-8">About Onyx AI</h1>

                <div className="prose prose-invert max-w-none">
                    <section className="mb-12">
                        <h2 className="text-2xl font-semibold text-white mb-4">Our Mission</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Onyx AI is on a mission to revolutionize how students learn and prepare for their academic journey.
                            We believe that every student deserves access to personalized, AI-powered study materials that adapt
                            to their unique learning style and needs.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-semibold text-white mb-4">What We Do</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                            Our platform transforms your course materials into comprehensive study packs that include:
                        </p>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <span className="text-primary">•</span>
                                <span>AI-generated summaries tailored to your learning preferences</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">•</span>
                                <span>Interactive quizzes to test your understanding</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">•</span>
                                <span>Curated video recommendations from across the web</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">•</span>
                                <span>Related projects from GitHub and other sources</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">•</span>
                                <span>Real exam papers for authentic practice</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">•</span>
                                <span>Personalized study roadmaps to guide your learning</span>
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-semibold text-white mb-4">Our Team</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            We're a passionate team of educators, engineers, and AI researchers dedicated to making
                            education more accessible and effective. Our diverse backgrounds in academia and technology
                            drive us to create innovative solutions for modern learners.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">Get in Touch</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Have questions or feedback? We'd love to hear from you!{' '}
                            <Link href="/contact" className="text-primary hover:underline">
                                Contact us
                            </Link>{' '}
                            or join our{' '}
                            <a href="https://discord.gg/onyx-ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                Discord community
                            </a>.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
}
