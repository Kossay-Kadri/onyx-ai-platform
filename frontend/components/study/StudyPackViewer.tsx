'use client';

import { useState, useMemo } from 'react';
import {
    FileText,
    HelpCircle,
    Map as MapIcon,
    Video,
    Code,
    GraduationCap,
    CheckCircle2,
    PlayCircle,
    ExternalLink,
    Eye,
    X,
    AlertCircle,
    Download,
    Share2,
    Plus,
    Maximize2,
    Minimize2,
    ListChecks,
    ArrowRight
} from 'lucide-react';
import { clsx } from 'clsx';
import * as Tabs from '@radix-ui/react-tabs';
import { toast } from 'sonner';

interface Section {
    id: string;
    type: 'SUMMARY' | 'QUIZZES' | 'VIDEOS' | 'PROJECTS' | 'EXAMS' | 'ROADMAP';
    content: any;
    orderIndex: number;
}

interface StudyPack {
    id: string;
    title: string;
    subject: string;
    chapter?: string;
    speciality?: string;
    createdAt: string;
    sections: Section[];
    metadata?: any;
    status?: string;
}

interface StudyPackViewerProps {
    pack: StudyPack;
    onNewPack?: () => void;
    isFullscreen?: boolean;
    onToggleFullscreen?: () => void;
}

export function StudyPackViewer({ pack, onNewPack, isFullscreen, onToggleFullscreen }: StudyPackViewerProps) {
    // 1. Extract Sections
    const sections = pack.sections || [];
    const summarySection = sections.find(s => s.type?.toUpperCase() === 'SUMMARY');
    const quizzesSection = sections.find(s => s.type?.toUpperCase() === 'QUIZZES');
    const videosSection = sections.find(s => s.type?.toUpperCase() === 'VIDEOS');
    const projectsSection = sections.find(s => s.type?.toUpperCase() === 'PROJECTS');
    const examsSection = sections.find(s => s.type?.toUpperCase() === 'EXAMS');
    const roadmapSection = sections.find(s => s.type?.toUpperCase() === 'ROADMAP');

    // 2. Extract Key Takeaways (if they exist in summary)
    const keyTakeaways = summarySection?.content?.keyPoints || [];
    const hasKeyTakeaways = keyTakeaways.length > 0;

    // 3. Determine Tabs
    const tabs = useMemo(() => {
        const t = [];
        if (summarySection) t.push({ id: 'summary', label: 'Summary', icon: FileText });
        if (hasKeyTakeaways) t.push({ id: 'takeaways', label: 'Key Takeaways', icon: ListChecks });
        if (quizzesSection) t.push({ id: 'quizzes', label: 'Quizzes', icon: HelpCircle });
        if (roadmapSection) t.push({ id: 'roadmap', label: 'Roadmap', icon: MapIcon });
        if (videosSection) t.push({ id: 'videos', label: 'Videos', icon: Video });
        if (projectsSection) t.push({ id: 'projects', label: 'Projects', icon: Code });
        if (examsSection) t.push({ id: 'exams', label: 'Exams', icon: GraduationCap });
        return t;
    }, [pack, hasKeyTakeaways]);

    const [activeTab, setActiveTab] = useState(tabs[0]?.id || 'summary');
    const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [selectedExam, setSelectedExam] = useState<any>(null);

    // Quiz Logic
    const handleQuizSubmit = () => {
        setQuizSubmitted(true);
        const questions = quizzesSection?.content.questions || [];
        let score = 0;
        questions.forEach((q: any) => {
            if (quizAnswers[q.id] === q.correctAnswer) score++;
        });
        toast.success(`You scored ${score} out of ${questions.length}!`);
    };

    // 4. Update active tab when tabs change (fix for potential blank screen on load)
    if (tabs.length > 0 && !tabs.find(t => t.id === activeTab)) {
        setActiveTab(tabs[0].id);
    }

    return (
        <div className="flex h-full bg-background/50 backdrop-blur-3xl rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
            {/* Left Sidebar Navigation */}
            <div className="w-64 flex-shrink-0 bg-card/50 border-r border-border/50 flex flex-col">
                <div className="p-5 border-b border-border/50">
                    <h2 className="font-bold text-lg truncate" title={pack.title}>{pack.title}</h2>
                    <p className="text-xs text-muted-foreground truncate">{pack.subject}</p>
                </div>

                <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                activeTab === tab.id
                                    ? "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20"
                                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                            )}
                        >
                            <tab.icon className={clsx("w-4 h-4", activeTab === tab.id ? "text-primary" : "opacity-70")} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="p-4 border-t border-border/50 space-y-2">
                    {onNewPack && (
                        <button onClick={onNewPack} className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-primary bg-primary/5 hover:bg-primary/10 rounded-lg transition-colors border border-primary/10">
                            <Plus className="w-3.5 h-3.5" />
                            New Generation
                        </button>
                    )}
                    <button className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg transition-colors">
                        <Download className="w-3.5 h-3.5" />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full overflow-hidden bg-background/80 relative">
                {/* Header Actions (Fullscreen, etc) */}
                <div className="absolute top-4 right-4 z-10 flex gap-2">
                    {onToggleFullscreen && (
                        <button
                            onClick={onToggleFullscreen}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors backdrop-blur-md bg-background/50 border border-border/50 shadow-sm"
                            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                        >
                            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                        </button>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto p-8 md:p-12 scrollbar-thin">
                    <div className="max-w-4xl mx-auto space-y-8 pb-20">

                        {/* 1. Summary Tab */}
                        {activeTab === 'summary' && summarySection && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border/40">
                                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-bold text-foreground">Course Material</h2>
                                        <p className="text-muted-foreground">Comprehensive summary and core concepts</p>
                                    </div>
                                </div>
                                <div className="prose prose-invert prose-lg max-w-none">
                                    <div
                                        className="font-serif leading-relaxed text-muted-foreground/90 space-y-6 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-foreground/90 [&>h3]:mt-8 [&>ul]:list-disc [&>ul]:pl-6 [&>p]:leading-7"
                                        dangerouslySetInnerHTML={{ __html: summarySection.content.content || summarySection.content }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* 2. Key Takeaways Tab */}
                        {activeTab === 'takeaways' && hasKeyTakeaways && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 rounded-lg bg-emerald-500/10">
                                        <ListChecks className="w-6 h-6 text-emerald-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-foreground">Key Takeaways</h2>
                                </div>

                                <div className="grid gap-4">
                                    {keyTakeaways.map((point: string, i: number) => (
                                        <div key={i} className="flex gap-4 p-5 rounded-xl bg-card border border-border/50 hover:border-emerald-500/30 transition-all hover:bg-secondary/30 group">
                                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-sm shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                                                {i + 1}
                                            </div>
                                            <p className="text-lg text-muted-foreground group-hover:text-foreground transition-colors pt-0.5 leading-relaxed">
                                                {point}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 3. Quizzes Tab */}
                        {activeTab === 'quizzes' && quizzesSection && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-orange-500/10">
                                            <HelpCircle className="w-6 h-6 text-orange-500" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-foreground">Knowledge Check</h2>
                                    </div>
                                    <span className="text-sm px-4 py-1.5 rounded-full bg-secondary text-muted-foreground border border-border font-medium">
                                        {quizzesSection.content.questions.length} Questions
                                    </span>
                                </div>

                                <div className="space-y-6">
                                    {quizzesSection.content.questions.map((quiz: any, idx: number) => {
                                        const isCorrect = quizAnswers[quiz.id] === quiz.correctAnswer;
                                        return (
                                            <div key={idx} className="p-6 rounded-2xl border border-border bg-card/30 hover:bg-card/50 transition-all">
                                                <div className="flex gap-5">
                                                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">
                                                        {idx + 1}
                                                    </span>
                                                    <div className="flex-1 space-y-5">
                                                        <h3 className="text-xl font-medium text-foreground leading-snug">{quiz.question}</h3>
                                                        <div className="space-y-3">
                                                            {quiz.options.map((ans: string, ansIdx: number) => {
                                                                const selected = quizAnswers[quiz.id] === ansIdx;
                                                                let styles = "border-border bg-background/50 hover:bg-secondary";

                                                                if (quizSubmitted) {
                                                                    if (ansIdx === quiz.correctAnswer) styles = "border-green-500/30 bg-green-500/10 text-green-400";
                                                                    else if (selected) styles = "border-red-500/30 bg-red-500/10 text-red-400";
                                                                    else styles = "opacity-50 border-transparent";
                                                                } else if (selected) {
                                                                    styles = "border-primary bg-primary/10 text-primary ring-1 ring-primary/20";
                                                                }

                                                                return (
                                                                    <div
                                                                        key={ansIdx}
                                                                        onClick={() => !quizSubmitted && setQuizAnswers(prev => ({ ...prev, [quiz.id]: ansIdx }))}
                                                                        className={clsx(
                                                                            "p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center group text-base",
                                                                            styles
                                                                        )}
                                                                    >
                                                                        <span>{ans}</span>
                                                                        {quizSubmitted && ansIdx === quiz.correctAnswer && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>

                                                        {quizSubmitted && (
                                                            <div className={clsx("p-5 rounded-xl flex gap-4 animate-in fade-in slide-in-from-top-2", isCorrect ? "bg-green-500/10 text-green-200 border border-green-500/20" : "bg-red-500/10 text-red-200 border border-red-500/20")}>
                                                                {isCorrect ? <CheckCircle2 className="w-6 h-6 shrink-0" /> : <AlertCircle className="w-6 h-6 shrink-0" />}
                                                                <div>
                                                                    <p className="font-bold mb-1">{isCorrect ? 'Correct Answer' : 'Incorrect'}</p>
                                                                    <p className="opacity-90 text-sm leading-relaxed">{quiz.explanation}</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="flex justify-center pt-8 pb-4">
                                    {!quizSubmitted ? (
                                        <button onClick={handleQuizSubmit} className="btn-primary px-8 py-3 text-base shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                                            Check All Answers
                                        </button>
                                    ) : (
                                        <button onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }} className="px-6 py-2.5 rounded-lg font-medium text-muted-foreground hover:bg-secondary border border-transparent hover:border-border transition-all">
                                            Reset Quiz
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* 4. Videos Tab */}
                        {activeTab === 'videos' && videosSection && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 rounded-lg bg-pink-500/10">
                                        <Video className="w-6 h-6 text-pink-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-foreground">Curated Videos</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {videosSection.content.videos.map((video: any, idx: number) => (
                                        <div key={idx} className="group rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5">
                                            <div className="aspect-video bg-black relative overflow-hidden">
                                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/30 transition-colors z-10">
                                                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                        <PlayCircle className="w-14 h-14 text-white drop-shadow-lg" />
                                                    </div>
                                                </div>
                                                {video.thumbnail && <img src={video.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105" />}
                                                <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/80 text-xs font-mono text-white font-medium z-10 backdrop-blur-md">
                                                    {video.duration || '10:00'}
                                                </div>
                                            </div>
                                            <div className="p-5">
                                                <h3 className="text-lg font-bold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">{video.title}</h3>
                                                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{video.description}</p>
                                                <a href={video.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline decoration-2 underline-offset-4">
                                                    Watch on YouTube <ExternalLink className="w-4 h-4" />
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 5. Projects Tab */}
                        {activeTab === 'projects' && projectsSection && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 rounded-lg bg-purple-500/10">
                                        <Code className="w-6 h-6 text-purple-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-foreground">Projects & Code</h2>
                                </div>

                                <div className="grid gap-6">
                                    {projectsSection.content.github?.map((project: any, idx: number) => (
                                        <div key={idx} className="p-6 rounded-2xl border border-border bg-card/40 hover:bg-card/80 transition-all shadow-sm">
                                            <div className="flex justify-between items-start mb-4">
                                                <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                                                    {project.title}
                                                </h3>
                                                <div className="px-3 py-1 rounded-full bg-secondary text-xs font-bold text-foreground border border-border flex items-center gap-1.5">
                                                    <span className="text-yellow-500">★</span> {project.stars}
                                                </div>
                                            </div>
                                            <p className="text-muted-foreground mb-6 leading-relaxed max-w-3xl">{project.description}</p>

                                            <div className="mb-6 rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] shadow-xl">
                                                <div className="flex items-center px-4 py-2.5 bg-[#161b22] border-b border-white/5 gap-2">
                                                    <div className="flex gap-1.5">
                                                        <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                                        <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                                    </div>
                                                    <span className="text-xs font-mono text-gray-500 ml-2">bash</span>
                                                </div>
                                                <div className="p-5 font-mono text-sm text-gray-300 overflow-x-auto">
                                                    <div className="flex gap-4">
                                                        <span className="text-gray-500 select-none">$</span>
                                                        <span>
                                                            <span className="text-pink-400">git</span> clone {project.url || 'https://github.com/example/project'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 flex-wrap">
                                                {project.techStack?.map((tech: string, i: number) => (
                                                    <span key={i} className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold border border-primary/10">
                                                        {tech}
                                                    </span>
                                                ))}
                                                <a href={project.url} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline">
                                                    View on GitHub <ExternalLink className="w-3.5 h-3.5" />
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 6. Exams Tab */}
                        {activeTab === 'exams' && examsSection && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 rounded-lg bg-blue-600/10">
                                        <GraduationCap className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-foreground">Past Exams</h2>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {examsSection.content.exams.map((exam: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="p-5 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 cursor-pointer group transition-all"
                                            onClick={() => setSelectedExam(exam)}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                                    <FileText className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{exam.title}</h3>
                                                    <p className="text-sm text-muted-foreground">{exam.institution} • {exam.year}</p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 7. Roadmap Tab */}
                        {activeTab === 'roadmap' && roadmapSection && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 rounded-lg bg-yellow-500/10">
                                        <MapIcon className="w-6 h-6 text-yellow-500" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-foreground">Learning Roadmap</h2>
                                </div>

                                <div className="relative pl-8 space-y-12 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-primary/50 before:to-transparent">
                                    {roadmapSection.content.phases.map((phase: any, idx: number) => (
                                        <div key={idx} className="relative">
                                            <div className="absolute -left-[42px] top-0 w-11 h-11 rounded-full border-4 border-background bg-card flex items-center justify-center text-primary font-bold shadow-lg z-10 ring-1 ring-border/50">
                                                {idx + 1}
                                            </div>
                                            <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-sm">
                                                <h3 className="text-xl font-bold text-foreground mb-2">{phase.name}</h3>
                                                <p className="text-muted-foreground mb-5 leading-relaxed">{phase.description}</p>
                                                <div className="space-y-3">
                                                    {phase.tasks?.map((task: any, tIdx: number) => (
                                                        <div key={tIdx} className="flex gap-3 text-sm items-start">
                                                            <div className="w-5 h-5 rounded-full border border-primary/30 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                                                                <CheckCircle2 className="w-3 h-3" />
                                                            </div>
                                                            <span className="text-foreground/80 pt-0.5">{task.title}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Blank State Fallback */}
                        {tabs.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                                <AlertCircle className="w-12 h-12 mb-4 opacity-50" />
                                <h3 className="text-lg font-semibold">No Content Available</h3>
                                <p>The generated packs appear to be empty.</p>
                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* Exam Viewer Modal */}
            {selectedExam && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="w-full max-w-5xl h-[85vh] bg-card border border-border rounded-2xl flex flex-col shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
                        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
                            <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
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
                                src={selectedExam.url || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'}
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
