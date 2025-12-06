import Link from 'next/link';
import {
    BookOpen,
    Sparkles,
    FileText,
    Video,
    FolderKanban,
    Map,
    ArrowRight,
    CheckCircle2,
    Zap,
    Globe,
    Share2,
    Cpu,
} from 'lucide-react';
import { HomeNavbar } from '@/components/layout/HomeNavbar';
import ToolsCarousel from '@/components/home/ToolsCarousel';

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <HomeNavbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-accent-purple/5 to-transparent" />
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute top-40 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
                        <Zap className="w-4 h-4 text-primary" />
                        <span className="text-sm text-primary">AI-Powered Learning</span>
                    </div>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
                        Turn your course files into
                        <br />
                        <span className="gradient-text">complete Study Packs</span>
                    </h1>

                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                        Upload your materials, describe your subject, and get AI-generated
                        summaries, quizzes, videos, projects, exams, and study roadmaps
                        — all in one place.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/study"
                            className="btn-primary text-lg px-8 py-4 gap-2"
                        >
                            <BookOpen className="w-5 h-5" />
                            Start Studying
                        </Link>
                        <button className="btn-outline text-lg px-8 py-4 gap-2">
                            <span>View Demo Pack</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-center gap-12 mt-16 text-center">
                        <div>
                            <div className="text-3xl font-bold text-foreground">10K+</div>
                            <div className="text-sm text-muted-foreground">Study Packs Created</div>
                        </div>
                        <div className="w-px h-12 bg-border" />
                        <div>
                            <div className="text-3xl font-bold text-foreground">50K+</div>
                            <div className="text-sm text-muted-foreground">Quizzes Generated</div>
                        </div>
                        <div className="w-px h-12 bg-border" />
                        <div>
                            <div className="text-3xl font-bold text-foreground">15+</div>
                            <div className="text-sm text-muted-foreground">Languages Supported</div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Features Carousel */}
            <section className="py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">

                        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                            Everything You Need to Excel
                        </h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            A complete suite of AI-powered tools for students
                        </p>
                    </div>

                    <ToolsCarousel />
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-secondary/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                            How It Works
                        </h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            Create a complete study pack in three simple steps
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                step: '01',
                                title: 'Describe Your Subject',
                                description:
                                    'Enter your subject, chapter, speciality, and language. We personalize everything to your needs.',
                                icon: FileText,
                            },
                            {
                                step: '02',
                                title: 'Upload Your Content',
                                description:
                                    'Drag and drop your PDFs, slides, notes — up to 25 files and 250MB total.',
                                icon: FolderKanban,
                            },
                            {
                                step: '03',
                                title: 'Get Your Study Pack',
                                description:
                                    'AI generates summaries, quizzes, videos, projects, exams, and a detailed roadmap.',
                                icon: Sparkles,
                            },
                        ].map((item) => (
                            <div
                                key={item.step}
                                className="card group hover:border-primary/50 transition-all"
                            >
                                <div className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors mb-4">
                                    {item.step}
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold text-foreground mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-muted-foreground">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent-purple/20 to-accent-pink/20" />
                <div className="absolute inset-0 bg-background/90" />

                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                        Ready to Transform Your Learning?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-10">
                        Join thousands of students who are studying smarter with Onyx AI.
                        Start free, upgrade anytime.
                    </p>
                    <Link
                        href="/register"
                        className="btn-primary text-lg px-10 py-4 gap-2"
                    >
                        <Sparkles className="w-5 h-5" />
                        Get Started Free
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-bold text-foreground">Onyx AI</span>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <Link href="/about" className="hover:text-foreground transition-colors">
                                About
                            </Link>
                            <Link href="/terms" className="hover:text-foreground transition-colors">
                                Terms
                            </Link>
                            <Link href="/privacy" className="hover:text-foreground transition-colors">
                                Privacy
                            </Link>
                            <Link href="/contact" className="hover:text-foreground transition-colors">
                                Contact
                            </Link>
                            <a
                                href="https://discord.gg/onyx-ai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-foreground transition-colors"
                            >
                                Community
                            </a>
                        </div>

                        <div className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Onyx AI. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
