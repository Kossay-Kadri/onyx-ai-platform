import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import Providers from './providers';

export const metadata: Metadata = {
    title: 'Onyx AI - Smart Study Companion',
    description:
        'Transform your course materials into complete Study Packs with AI-powered summaries, quizzes, videos, projects, exams, and roadmaps.',
    keywords: [
        'study',
        'AI',
        'learning',
        'education',
        'quiz',
        'summary',
        'study pack',
    ],
    authors: [{ name: 'Onyx AI' }],
    openGraph: {
        title: 'Onyx AI - Smart Study Companion',
        description:
            'Transform your course materials into complete Study Packs with AI.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Onyx AI',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-background">
                <Providers>
                    {children}
                </Providers>
                <Toaster
                    position="top-right"
                    richColors
                    closeButton
                    theme="dark"
                />
            </body>
        </html>
    );
}
