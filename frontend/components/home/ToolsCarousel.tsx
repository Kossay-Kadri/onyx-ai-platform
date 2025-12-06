'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cpu,
    CheckCircle2,
    Video,
    FolderKanban,
    FileText,
    Map,
    Globe,
    Share2,
    ChevronsLeft,
    ChevronsRight,
} from 'lucide-react';
import { clsx } from 'clsx';
import Link from 'next/link';

const TOOLS = [
    {
        icon: Cpu,
        title: 'AI-Generated Summaries',
        description: 'Get concise, well-structured summaries with key points and definitions.',
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
        shadow: '#3b82f6' // blue-500
    },
    {
        icon: CheckCircle2,
        title: 'Interactive Quizzes',
        description: 'MCQs, True/False, and open-ended questions with adjustable difficulty.',
        color: 'text-green-500',
        bg: 'bg-green-500/10',
        shadow: '#22c55e' // green-500
    },
    {
        icon: Video,
        title: 'Curated Videos',
        description: 'Relevant explainer videos from across the web, not just YouTube.',
        color: 'text-red-500',
        bg: 'bg-red-500/10',
        shadow: '#ef4444' // red-500
    },
    {
        icon: FolderKanban,
        title: 'Real Projects',
        description: 'GitHub repos, DockerHub images, and portfolio projects to learn from.',
        color: 'text-purple-500',
        bg: 'bg-purple-500/10',
        shadow: '#a855f7' // purple-500
    },
    {
        icon: FileText,
        title: 'Past Exams',
        description: 'Find real exam papers prioritized by your university and country.',
        color: 'text-yellow-500',
        bg: 'bg-yellow-500/10',
        shadow: '#eab308' // yellow-500
    },
    {
        icon: Map,
        title: 'Study Roadmaps',
        description: 'Detailed learning paths with phases, tasks, and time estimates.',
        color: 'text-cyan-500',
        bg: 'bg-cyan-500/10',
        shadow: '#06b6d4' // cyan-500
    },
    {
        icon: Globe,
        title: 'Multi-Language',
        description: 'Generate study packs in English, French, Arabic, and more.',
        color: 'text-indigo-500',
        bg: 'bg-indigo-500/10',
        shadow: '#6366f1' // indigo-500
    },
    {
        icon: Share2,
        title: 'Share & Collaborate',
        description: 'Share packs with classmates via public links or share codes.',
        color: 'text-pink-500',
        bg: 'bg-pink-500/10',
        shadow: '#ec4899' // pink-500
    }
];

export default function ToolsCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % TOOLS.length);
    }, []);

    const prevSlide = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + TOOLS.length) % TOOLS.length);
    }, []);

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [nextSlide, prevSlide]);

    return (
        <div className="relative w-full max-w-6xl mx-auto h-[500px] flex items-center justify-center perspective-1000 overflow-visible px-4 sm:px-12">

            {/* Cards Container */}
            <div className="relative w-full h-[400px] flex items-center justify-center">
                <AnimatePresence mode="popLayout">
                    {TOOLS.map((tool, index) => {
                        // Calculate offset relative to active
                        // We need to handle the wrap-around for proper 'distance' check
                        let offset = (index - activeIndex);
                        // Adjust for wrap-around short path
                        if (offset > TOOLS.length / 2) offset -= TOOLS.length;
                        if (offset < -TOOLS.length / 2) offset += TOOLS.length;

                        // Only show close neighbors for performance/visual clarity
                        if (Math.abs(offset) > 2) return null;

                        const isActive = offset === 0;

                        return (
                            <motion.div
                                key={tool.title}
                                layout
                                initial={false}
                                animate={{
                                    x: offset * 320, // 320px spacing
                                    scale: isActive ? 1 : 0.85,
                                    zIndex: 100 - Math.abs(offset),
                                    opacity: isActive ? 1 : 0.4,
                                    rotateY: offset * -15, // Rotate inwards
                                }}
                                style={{
                                    boxShadow: isActive
                                        ? `0 25px 50px -12px ${tool.shadow}50, 0 0 15px ${tool.shadow}30`
                                        : 'none'
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30
                                }}
                                className={clsx(
                                    "absolute w-[350px] aspect-[4/5] rounded-3xl p-8 flex flex-col items-center justify-center text-center backdrop-blur-xl transition-all duration-300 origin-center",
                                    isActive
                                        ? "bg-gradient-to-br from-white/80 to-white/40 dark:from-card/80 dark:to-card/40 border border-white/60 dark:border-white/10 ring-1 ring-black/5 dark:ring-white/10 scale-105"
                                        : "bg-white/20 dark:bg-card/20 grayscale-[30%] border border-white/30 dark:border-white/5 blur-[1px] hover:blur-none opacity-60 hover:opacity-100"
                                )}
                                onClick={() => setActiveIndex(index)}
                            >
                                {/* Glass shine effect */}
                                <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-t-3xl" />

                                <div className={clsx("w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg", tool.bg)}>
                                    <tool.icon className={clsx("w-10 h-10", tool.color)} />
                                </div>

                                <h3 className="text-2xl font-bold text-foreground mb-4">{tool.title}</h3>
                                <p className="text-muted-foreground leading-relaxed mb-8">{tool.description}</p>

                                <button className={clsx("btn-secondary rounded-full px-6 py-2 text-sm font-medium transition-opacity", isActive ? "opacity-100" : "opacity-0 pointer-events-none")}>
                                    Learn More
                                </button>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-[110] p-12 text-muted-foreground/50 hover:text-primary transition-all hover:scale-125 focus:outline-none"
                aria-label="Previous Slide"
            >
                <ChevronsLeft className="w-10 h-10 md:w-16 md:h-16" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-[110] p-12 text-muted-foreground/50 hover:text-primary transition-all hover:scale-125 focus:outline-none"
                aria-label="Next Slide"
            >
                <ChevronsRight className="w-10 h-10 md:w-16 md:h-16" />
            </button>
        </div>
    );
}
