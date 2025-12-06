'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    ArrowLeft,
    AlertCircle,
    BookOpen,
    Clock,
    FileText,
    HelpCircle,
    Layout,
    Video,
    Share2,
    Download,
    GraduationCap,
    Code,
    CheckCircle2,
    Map,
    ExternalLink,
    PlayCircle,
    Eye,
    X,
} from 'lucide-react';
import { toast } from 'sonner';
import { clsx } from 'clsx';
import * as Tabs from '@radix-ui/react-tabs';
import { api } from '@/lib/api';
import { ResizableSplitter } from '@/components/ui/ResizableSplitter';

interface StudyPack {
    id: string;
    title: string;
    subject: string;
    chapter?: string;
    speciality?: string;
    createdAt: string;
    status: string;
    sections: Section[];
    metadata: any;
}

interface Section {
    id: string;
    type: 'SUMMARY' | 'QUIZZES' | 'VIDEOS' | 'PROJECTS' | 'EXAMS' | 'ROADMAP';
    content: any;
    orderIndex: number;
}

export default function StudyPackDetailsPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [pack, setPack] = useState<StudyPack | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('summary');

    // Quiz State
    const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [selectedExam, setSelectedExam] = useState<any>(null);

    useEffect(() => {
        const fetchPack = async () => {
            try {
                const { data } = await api.get(`/study-packs/${params.id}`);

                // Parse content (handles Prisma stringified JSON)
                if (data.sections) {
                    data.sections = data.sections.map((s: any) => {
                        try {
                            return {
                                ...s,
                                content: typeof s.content === 'string' ? JSON.parse(s.content) : s.content
                            };
                        } catch (e) {
                            return s;
                        }
                    });
                }

                setPack(data);

                // Set initial tab to the first available section type mapped to lower case
                if (data.sections?.length > 0) {
                    setActiveTab(data.sections[0].type.toLowerCase());
                }
            } catch (error) {
                console.error('Failed to load study pack:', error);
                toast.error('Failed to load study pack');
                router.push('/study');
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchPack();
        }
    }, [params.id, router]);

    const handleQuizSubmit = () => {
        setQuizSubmitted(true);
        // Calculate score
        const quizzes = pack?.sections.find(s => s.type === 'QUIZZES')?.content.questions || [];
        let score = 0;
        quizzes.forEach((q: any) => {
            if (quizAnswers[q.id] === q.correctAnswer) score++;
        });
        toast.success(`You scored ${score} out of ${quizzes.length}!`);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
            </div>
        );
    }

    if (!pack) return null;

    // Helper to find section content
    const getSection = (type: string) => pack.sections.find(s => s.type === type)?.content;

    const summary = getSection('SUMMARY');
    const quizzes = getSection('QUIZZES');
    const videos = getSection('VIDEOS');
    const projects = getSection('PROJECTS');
    const exams = getSection('EXAMS');
    const roadmap = getSection('ROADMAP');

    const availableTabs = pack.sections.map(s => s.type.toLowerCase());

    return (
        <div className="h-full flex flex-col overflow-hidden">
            {/* Header */}
            <div className="shrink-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/40 p-4 md:px-8 md:py-6 bg-onyx-950 z-10">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.back()}
                        className="p-2 hover:bg-secondary rounded-xl transition-colors border border-transparent hover:border-border"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{pack.title}</h1>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1.5 bg-secondary/50 px-2 py-0.5 rounded-md">
                                <BookOpen className="h-3.5 w-3.5" />
                                {pack.subject}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" />
                                {new Date(pack.createdAt).toLocaleDateString()}
                            </span>
                            {pack.metadata?.institution && (
                                <span className="flex items-center gap-1.5">
                                    <GraduationCap className="h-3.5 w-3.5" />
                                    {pack.metadata.institution}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none btn-secondary gap-2 text-sm h-9">
                        <Download className="h-4 w-4" />
                        Export PDF
                    </button>
                    <button className="flex-1 md:flex-none btn-primary gap-2 text-sm h-9">
                        <Share2 className="h-4 w-4" />
                        Share
                    </button>
                </div>
            </div>

            {/* Content Splitter */}
            <div className="flex-1 overflow-hidden relative">
                <Tabs.Root value={activeTab} onValueChange={setActiveTab} orientation="vertical" className="h-full w-full">
                    <ResizableSplitter
                        initialLeftWidth={20}
                        minLeftWidth={15}
                        maxLeftWidth={40}
                        leftPanel={
                            <div className="h-full bg-card/30 border-r border-border/40 overflow-y-auto p-4">
                                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 px-2">
                                    Course Modules
                                </div>
                                <Tabs.List className="flex flex-col gap-2 w-full">
                                    {summary && (
                                        <Tabs.Trigger value="summary" className="group data-[state=active]:bg-primary/10 data-[state=active]:border-primary/50 relative px-4 py-3 rounded-lg border border-transparent hover:bg-secondary/50 transition-all text-left w-full">
                                            <span className="flex items-center gap-3 font-medium group-data-[state=active]:text-primary text-muted-foreground">
                                                <FileText className="h-4 w-4" /> Summary
                                            </span>
                                        </Tabs.Trigger>
                                    )}
                                    {quizzes && (
                                        <Tabs.Trigger value="quizzes" className="group data-[state=active]:bg-primary/10 data-[state=active]:border-primary/50 relative px-4 py-3 rounded-lg border border-transparent hover:bg-secondary/50 transition-all text-left w-full">
                                            <span className="flex items-center gap-3 font-medium group-data-[state=active]:text-primary text-muted-foreground">
                                                <HelpCircle className="h-4 w-4" /> Quizzes
                                            </span>
                                        </Tabs.Trigger>
                                    )}
                                    {roadmap && (
                                        <Tabs.Trigger value="roadmap" className="group data-[state=active]:bg-primary/10 data-[state=active]:border-primary/50 relative px-4 py-3 rounded-lg border border-transparent hover:bg-secondary/50 transition-all text-left w-full">
                                            <span className="flex items-center gap-3 font-medium group-data-[state=active]:text-primary text-muted-foreground">
                                                <Map className="h-4 w-4" /> Roadmap
                                            </span>
                                        </Tabs.Trigger>
                                    )}
                                    {videos && (
                                        <Tabs.Trigger value="videos" className="group data-[state=active]:bg-primary/10 data-[state=active]:border-primary/50 relative px-4 py-3 rounded-lg border border-transparent hover:bg-secondary/50 transition-all text-left w-full">
                                            <span className="flex items-center gap-3 font-medium group-data-[state=active]:text-primary text-muted-foreground">
                                                <Video className="h-4 w-4" /> Videos
                                            </span>
                                        </Tabs.Trigger>
                                    )}
                                    {projects && (
                                        <Tabs.Trigger value="projects" className="group data-[state=active]:bg-primary/10 data-[state=active]:border-primary/50 relative px-4 py-3 rounded-lg border border-transparent hover:bg-secondary/50 transition-all text-left w-full">
                                            <span className="flex items-center gap-3 font-medium group-data-[state=active]:text-primary text-muted-foreground">
                                                <Code className="h-4 w-4" /> Projects
                                            </span>
                                        </Tabs.Trigger>
                                    )}
                                    {exams && (
                                        <Tabs.Trigger value="exams" className="group data-[state=active]:bg-primary/10 data-[state=active]:border-primary/50 relative px-4 py-3 rounded-lg border border-transparent hover:bg-secondary/50 transition-all text-left w-full">
                                            <span className="flex items-center gap-3 font-medium group-data-[state=active]:text-primary text-muted-foreground">
                                                <GraduationCap className="h-4 w-4" /> Exams
                                            </span>
                                        </Tabs.Trigger>
                                    )}
                                </Tabs.List>
                            </div>
                        }
                        rightPanel={
                            <div className="h-full overflow-y-auto overflow-x-hidden p-6 md:p-10 scrollbar-thin">
                                {/* SUMMARY TAB */}
                                {summary && (
                                    <Tabs.Content value="summary" className="animate-in fade-in slide-in-from-bottom-4 duration-500 outline-none">
                                        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                                            <div className="lg:col-span-2 space-y-8">
                                                <div className="card p-8 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-primary/10 shadow-xl shadow-primary/5 hover:shadow-primary/10 transition-shadow">
                                                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 mb-6">Course Material</h2>
                                                    {/* Using dangerouslySetInnerHTML for rich formatting (docx-like) */}
                                                    <div
                                                        className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-primary prose-a:text-accent-blue prose-strong:text-white"
                                                        dangerouslySetInnerHTML={{ __html: summary.content }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="card p-6 border-l-4 border-l-accent-cyan bg-card/50">
                                                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                                        <CheckCircle2 className="h-5 w-5 text-accent-cyan" />
                                                        Key Takeaways
                                                    </h3>
                                                    <ul className="space-y-3">
                                                        {summary.keyPoints?.map((point: string, i: number) => (
                                                            <li key={i} className="flex gap-3 text-muted-foreground text-sm leading-relaxed">
                                                                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-cyan shrink-0" />
                                                                {point}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </Tabs.Content>
                                )}

                                {/* QUIZZES TAB */}
                                {quizzes && (
                                    <Tabs.Content value="quizzes" className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto outline-none">
                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between mb-2">
                                                <h2 className="text-2xl font-bold text-white">Knowledge Check</h2>
                                                <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                                                    {quizzes.questions.length} Questions
                                                </span>
                                            </div>

                                            {quizzes.questions.map((quiz: any, idx: number) => {
                                                const isCorrect = quizAnswers[quiz.id] === quiz.correctAnswer;
                                                const isSelected = quizAnswers[quiz.id] !== undefined;

                                                return (
                                                    <div key={idx} className="card p-6 border transition-all hover:border-border/80">
                                                        <div className="flex gap-4">
                                                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-secondary text-sm font-bold text-muted-foreground shrink-0">
                                                                {idx + 1}
                                                            </span>
                                                            <div className="flex-1 space-y-4">
                                                                <h3 className="text-lg font-medium text-white leading-relaxed">
                                                                    {quiz.question}
                                                                </h3>
                                                                <div className="space-y-2.5">
                                                                    {quiz.options.map((ans: string, ansIdx: number) => {
                                                                        const selected = quizAnswers[quiz.id] === ansIdx;
                                                                        let borderColor = "border-border";
                                                                        let bgColor = "bg-transparent";

                                                                        if (quizSubmitted) {
                                                                            if (ansIdx === quiz.correctAnswer) {
                                                                                borderColor = "border-emerald-500/50";
                                                                                bgColor = "bg-emerald-500/10";
                                                                            } else if (selected) {
                                                                                borderColor = "border-red-500/50";
                                                                                bgColor = "bg-red-500/10";
                                                                            }
                                                                        } else if (selected) {
                                                                            borderColor = "border-primary";
                                                                            bgColor = "bg-primary/10";
                                                                        }

                                                                        return (
                                                                            <div
                                                                                key={ansIdx}
                                                                                onClick={() => !quizSubmitted && setQuizAnswers(prev => ({ ...prev, [quiz.id]: ansIdx }))}
                                                                                className={clsx(
                                                                                    "p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group",
                                                                                    borderColor,
                                                                                    bgColor,
                                                                                    !quizSubmitted && "hover:bg-secondary/50"
                                                                                )}
                                                                            >
                                                                                <span className={clsx("text-sm", selected ? "text-white" : "text-muted-foreground group-hover:text-white")}>
                                                                                    {ans}
                                                                                </span>
                                                                                {quizSubmitted && ansIdx === quiz.correctAnswer && (
                                                                                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                                                                )}
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>

                                                                {quizSubmitted && (
                                                                    <div className={clsx(
                                                                        "mt-4 p-4 rounded-lg text-sm leading-relaxed flex items-start gap-3",
                                                                        isCorrect ? "bg-emerald-500/10 text-emerald-200 border border-emerald-500/20" : "bg-red-500/10 text-red-200 border border-red-500/20"
                                                                    )}>
                                                                        {isCorrect ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <AlertCircle className="h-5 w-5 shrink-0" />}
                                                                        <div>
                                                                            <strong className="block mb-1">{isCorrect ? 'Correct!' : 'Incorrect'}</strong>
                                                                            {quiz.explanation}
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}

                                            {!quizSubmitted ? (
                                                <div className="flex justify-end pt-4">
                                                    <button
                                                        onClick={handleQuizSubmit}
                                                        disabled={Object.keys(quizAnswers).length < quizzes.questions.length}
                                                        className="btn-primary"
                                                    >
                                                        Check Results
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/30 border border-primary/20 text-center animate-in zoom-in-50 duration-300">
                                                    <div className="flex justify-center mb-4">
                                                        <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                                                            <CheckCircle2 className="h-8 w-8 text-primary" />
                                                        </div>
                                                    </div>
                                                    <h3 className="text-2xl font-bold text-white mb-2">Quiz Completed!</h3>
                                                    <p className="text-muted-foreground mb-6">
                                                        You scored <span className="text-primary text-xl font-bold">{Object.keys(quizAnswers).filter(k => quizAnswers[k] === quizzes.questions.find((q: any) => q.id === k).correctAnswer).length}</span> out of <span className="text-white font-bold">{quizzes.questions.length}</span>
                                                    </p>
                                                    <div className="flex justify-center gap-4">
                                                        <button onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }} className="btn-secondary">
                                                            Retake Quiz
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </Tabs.Content>
                                )}

                                {/* ROADMAP TAB */}
                                {roadmap && (
                                    <Tabs.Content value="roadmap" className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto outline-none">
                                        <div className="card p-8">
                                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                                <Map className="h-6 w-6 text-primary" />
                                                {roadmap.totalDuration} Guided Plan
                                            </h2>
                                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border/50 before:to-transparent">
                                                {roadmap.phases.map((phase: any, index: number) => (
                                                    <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/50 bg-card text-primary shadow-[0_0_15px_rgba(0,0,0,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                                            <span className="font-bold text-sm">{index + 1}</span>
                                                        </div>
                                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all hover:border-primary/30 group-hover:shadow-lg">
                                                            <div className="flex items-center justify-between mb-2">
                                                                <h3 className="font-bold text-white text-lg">{phase.name}</h3>
                                                            </div>
                                                            <p className="text-muted-foreground text-sm mb-4">{phase.description}</p>

                                                            <div className="space-y-3">
                                                                {phase.tasks?.map((task: any, tIdx: number) => (
                                                                    <div key={tIdx} className="flex items-start gap-3 p-2 rounded-lg bg-secondary/30">
                                                                        <div className="mt-1 h-2 w-2 rounded-full bg-accent-purple" />
                                                                        <span className="text-sm text-gray-300">{task.title}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </Tabs.Content>
                                )}

                                {/* VIDEOS TAB */}
                                {videos && (
                                    <Tabs.Content value="videos" className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto outline-none">
                                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {videos.videos.map((video: any, idx: number) => (
                                                <div key={idx} className="card group overflow-hidden border-border/50 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
                                                    <div className="relative aspect-video bg-black/40 overflow-hidden">
                                                        <img
                                                            src={video.thumbnail}
                                                            alt={video.title}
                                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                                                            onError={(e) => {
                                                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60';
                                                            }}
                                                        />
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 backdrop-blur-[2px]">
                                                            <PlayCircle className="h-12 w-12 text-white drop-shadow-lg scale-90 group-hover:scale-100 transition-transform" />
                                                        </div>
                                                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs font-medium text-white font-mono">
                                                            {video.duration}
                                                        </div>
                                                    </div>
                                                    <div className="p-5 space-y-3">
                                                        <h3 className="font-bold text-lg text-white line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                                                            {video.title}
                                                        </h3>
                                                        <p className="text-sm text-muted-foreground line-clamp-2">
                                                            {video.description}
                                                        </p>
                                                        <div className="pt-2 flex items-center justify-between">
                                                            <span className="text-xs font-medium px-2 py-1 bg-secondary rounded text-muted-foreground">{video.platform}</span>
                                                            <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                                                                Watch Now <ExternalLink className="h-3 w-3" />
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </Tabs.Content>
                                )}

                                {/* PROJECTS TAB */}
                                {projects && (
                                    <Tabs.Content value="projects" className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto outline-none">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            {projects.github?.map((project: any, idx: number) => (
                                                <div key={idx} className="card p-6 border-border/50 hover:border-primary/50 transition-all flex flex-col h-full">
                                                    <div className="flex items-start justify-between mb-4">
                                                        <div className="p-3 rounded-lg bg-secondary/50 text-white">
                                                            <Code className="h-6 w-6" />
                                                        </div>
                                                        <div className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
                                                            {project.stars} ★
                                                        </div>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                                    <p className="text-muted-foreground text-sm mb-6 flex-1">{project.description}</p>

                                                    <div className="space-y-4">
                                                        <div className="flex flex-wrap gap-2">
                                                            {project.techStack?.map((tech: string, i: number) => (
                                                                <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                        </div>
                                                        <a
                                                            href={project.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="btn-secondary w-full justify-center gap-2 group"
                                                        >
                                                            View Source
                                                            <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                                                        </a>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </Tabs.Content>
                                )}

                                {/* EXAMS TAB */}
                                {exams && (
                                    <Tabs.Content value="exams" className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto outline-none">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            {exams.exams.map((exam: any, idx: number) => (
                                                <div
                                                    key={idx}
                                                    className="card p-6 flex items-center justify-between group hover:border-primary/50 transition-all cursor-pointer"
                                                    onClick={() => setSelectedExam({
                                                        ...exam,
                                                        url: exam.url || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' // Fallback for mock
                                                    })}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-12 w-12 rounded-lg bg-accent-pink/10 flex items-center justify-center text-accent-pink">
                                                            <FileText className="h-6 w-6" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-bold text-white group-hover:text-primary transition-colors hover:underline decoration-primary/50 underline-offset-4">
                                                                {exam.title}
                                                            </h3>
                                                            <p className="text-sm text-muted-foreground">{exam.institution} • {exam.year}</p>
                                                        </div>
                                                    </div>
                                                    <button className="p-3 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-white">
                                                        <Eye className="h-5 w-5" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                        {exams.exams.length === 0 && (
                                            <div className="text-center py-12 text-muted-foreground">
                                                No exams found for this subject.
                                            </div>
                                        )}
                                    </Tabs.Content>
                                )}
                            </div>
                        }
                    />
                </Tabs.Root>
            </div>

            {/* Exam View Modal */}
            {selectedExam && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="w-full max-w-5xl h-[85vh] bg-card border border-border rounded-2xl flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <h3 className="font-bold text-lg text-white flex items-center gap-2">
                                <FileText className="h-5 w-5 text-primary" />
                                {selectedExam.title}
                            </h3>
                            <button
                                onClick={(e) => { e.stopPropagation(); setSelectedExam(null); }}
                                className="p-2 hover:bg-secondary rounded-lg transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="flex-1 bg-secondary/20 p-1">
                            <iframe
                                src={selectedExam.url}
                                className="w-full h-full rounded-lg bg-white"
                                title="Exam Viewer"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
