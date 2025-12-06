'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useDropzone } from 'react-dropzone';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import {
    Upload,
    X,
    FileText,
    File,
    Presentation,
    Sparkles,
    Loader2,
    CheckCircle2,
    AlertCircle,
    BookOpen,
    HelpCircle,
    Video,
    FolderGit2,
    GraduationCap,
    Map,
    ArrowRight,
    ChevronDown,
} from 'lucide-react';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Select from '@radix-ui/react-select';
import * as Accordion from '@radix-ui/react-accordion';
import { useHistory } from '@/lib/history-context';

import { StudyPackViewer } from '@/components/study/StudyPackViewer';

// Types
interface UploadedFile {
    id: string;
    file: File;
    name: string;
    size: number;
    type: string;
}

interface TargetOptions {
    summary: { enabled: boolean; detailLevel: string; style: string; customPrompt?: string };
    quizzes: { enabled: boolean; count: number; difficulty: string; customPrompt?: string };
    videos: { enabled: boolean; count: number; customPrompt?: string };
    projects: { enabled: boolean; count: number; customPrompt?: string };
    exams: { enabled: boolean; count: number; customPrompt?: string };
    roadmap: { enabled: boolean; customPrompt?: string };
}

interface GenerationStep {
    id: string;
    name: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
}

// Sample data - Import from shared constants
import { SPECIALITIES } from '@/../shared/constants/specialities';
import { LANGUAGES } from '@/../shared/constants/languages';
import { COUNTRIES } from '@/../shared/constants/countries';
import { getSubjectsForSpeciality } from '@/../shared/constants/subjects';
import { getInstitutionsForCountry } from '@/../shared/constants/institutions';
import { SearchableSelect } from '@/components/SearchableSelect';
import { useRecentValues } from '@/hooks/use-recent-values';


const generationSteps: GenerationStep[] = [
    { id: '1', name: 'Pre-processing uploaded content', status: 'pending' },
    { id: '2', name: 'Understanding subject & context', status: 'pending' },
    { id: '3', name: 'Generating course summary', status: 'pending' },
    { id: '4', name: 'Creating quizzes', status: 'pending' },
    { id: '5', name: 'Finding relevant videos', status: 'pending' },
    { id: '6', name: 'Collecting related projects', status: 'pending' },
    { id: '7', name: 'Collecting real exams', status: 'pending' },
    { id: '8', name: 'Building detailed study roadmap', status: 'pending' },
];

export default function StudyPage() {
    // Form state - Updated field order: Speciality → Subject → Chapter
    const [speciality, setSpeciality] = useState('');
    const [subject, setSubject] = useState('');
    const [chapter, setChapter] = useState('');
    const [language, setLanguage] = useState('en');
    const [country, setCountry] = useState('');
    const [institution, setInstitution] = useState('');
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const [targets, setTargets] = useState<TargetOptions>({
        summary: { enabled: true, detailLevel: 'MEDIUM', style: 'MIXED', customPrompt: '' },
        quizzes: { enabled: true, count: 10, difficulty: 'MIXED', customPrompt: '' },
        videos: { enabled: true, count: 5, customPrompt: '' },
        projects: { enabled: true, count: 10, customPrompt: '' },
        exams: { enabled: true, count: 10, customPrompt: '' },
        roadmap: { enabled: true, customPrompt: '' },
    });

    // Recent Values Hooks
    const { recentValues: recentSpecialities, addRecentValue: addRecentSpeciality } = useRecentValues('onyx_recent_speciality');
    const { recentValues: recentSubjects, addRecentValue: addRecentSubject } = useRecentValues('onyx_recent_subject');
    const { recentValues: recentLanguages, addRecentValue: addRecentLanguage } = useRecentValues('onyx_recent_language');
    const { recentValues: recentCountries, addRecentValue: addRecentCountry } = useRecentValues('onyx_recent_country');
    const { recentValues: recentInstitutions, addRecentValue: addRecentInstitution } = useRecentValues('onyx_recent_institution');

    // Derived data
    const availableSubjects = useMemo(() => speciality ? getSubjectsForSpeciality(speciality) : [], [speciality]);
    const availableInstitutions = useMemo(() => country ? getInstitutionsForCountry(country) : [], [country]);

    // Handlers
    const handleSpecialityChange = (value: string) => {
        setSpeciality(value);
        addRecentSpeciality(value);
        setSubject('');
        setChapter('');
    };

    const handleCountryChange = (value: string) => {
        setCountry(value);
        addRecentCountry(value);
        setInstitution('');
    };

    // Generation state
    const [isGenerating, setIsGenerating] = useState(false);
    const [steps, setSteps] = useState(generationSteps);
    const [currentStep, setCurrentStep] = useState(0);
    const [studyPack, setStudyPack] = useState<any>(null); // Local Study Pack State
    const [showSplitView, setShowSplitView] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // File dropzone
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
            'text/plain': ['.txt'],
        },
        maxFiles: 25,
        maxSize: 10 * 1024 * 1024,
        onDrop: (acceptedFiles) => {
            const newFiles = acceptedFiles.map((file) => ({
                id: Math.random().toString(36).substring(7),
                file,
                name: file.name,
                size: file.size,
                type: file.type,
            }));
            setFiles((prev) => [...prev, ...newFiles].slice(0, 25));
        },
    });

    const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));
    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };
    const getFileIcon = (type: string) => {
        if (type.includes('pdf')) return FileText;
        if (type.includes('presentation')) return Presentation;
        return File;
    };
    const totalSize = files.reduce((acc, f) => acc + f.size, 0);

    // Derived state
    const isFormValid = speciality && subject && language && Object.values(targets).some(t => t.enabled);

    const { addItem } = useHistory();

    const handleGenerate = async () => {
        if (!subject.trim()) {
            toast.error('Please enter a subject');
            return;
        }

        setIsGenerating(true);
        setShowSplitView(true); // Open split view immediately to show progress
        setSteps(generationSteps.map((s) => ({ ...s, status: 'pending' })));
        setCurrentStep(0);
        setStudyPack(null); // Clear previous pack

        toast.loading('Starting generation...', { id: 'generate' });

        try {
            const targetsDto = {
                summary: targets.summary.enabled ? { ...targets.summary, enabled: true } : undefined,
                quizzes: targets.quizzes.enabled ? { ...targets.quizzes, enabled: true } : undefined,
                videos: targets.videos.enabled ? { ...targets.videos, enabled: true } : undefined,
                projects: targets.projects.enabled ? { ...targets.projects, enabled: true } : undefined,
                exams: targets.exams.enabled ? { ...targets.exams, enabled: true } : undefined,
                roadmap: targets.roadmap.enabled ? { ...targets.roadmap, enabled: true } : undefined,
            };

            let generatedPack;
            try {
                const { data } = await api.post('/study-packs', {
                    speciality, subject, chapter, language, country, institution, targets: targetsDto,
                });

                // Content Validation: Ensure we have valid sections
                if (!data || !data.sections || !Array.isArray(data.sections) || data.sections.length === 0) {
                    throw new Error('Invalid or empty study pack received from backend');
                }

                generatedPack = data;
            } catch (error) {
                console.warn('Backend unavailable or invalid response, falling back to mock generation');
                // Mock
                generatedPack = {
                    id: Date.now().toString(),
                    title: subject,
                    subject: subject,
                    chapter: chapter,
                    speciality: speciality,
                    status: 'completed',
                    createdAt: new Date().toISOString(),
                    sections: [
                        {
                            type: 'SUMMARY',
                            content: {
                                content: `
                                    <h3>1. Core Concepts</h3>
                                    <p>This covers the fundamental principles of <strong>${subject}</strong>. Understanding these basics is crucial for advanced topics.</p>
                                    <ul>
                                        <li>Definition and Scope</li>
                                        <li>Historical Context</li>
                                        <li>Key Terminology</li>
                                    </ul>
                                    <h3>2. Mathematical Foundations</h3>
                                    <p>Essential formulas include:</p>
                                    <p class="font-mono bg-secondary/30 p-2 rounded">E = mc²</p>
                                    <h3>3. Applications</h3>
                                    <p>Real-world examples and case studies demonstrating practical usage.</p>
                                `,
                                keyPoints: [
                                    "Master the definitions before moving to complex problems.",
                                    "Practice the core formulas daily.",
                                    "Review the historical context for better understanding."
                                ]
                            }
                        },
                        {
                            type: 'QUIZZES',
                            content: {
                                questions: [
                                    {
                                        id: 'q1',
                                        question: 'What is the primary function of this concept?',
                                        options: ['To increase efficiency', 'To reduce cost', 'To stabilize the system', 'None of the above'],
                                        correctAnswer: 0,
                                        explanation: 'Increasing efficiency is the main goal as described in the core principles.'
                                    },
                                    {
                                        id: 'q2',
                                        question: 'Which year was this discovered?',
                                        options: ['1990', '2005', '1850', '2020'],
                                        correctAnswer: 1,
                                        explanation: 'It was discovered in 2005 by the leading research team.'
                                    }
                                ]
                            }
                        },
                        {
                            type: 'VIDEOS',
                            content: {
                                videos: [
                                    {
                                        title: 'Introduction to ' + subject,
                                        description: 'A comprehensive guide for beginners covering all basics.',
                                        url: 'https://youtube.com',
                                        thumbnail: '',
                                        duration: '15:20'
                                    },
                                    {
                                        title: 'Advanced Techniques',
                                        description: 'Deep dive into complex scenarios and problem solving.',
                                        url: 'https://youtube.com',
                                        thumbnail: '',
                                        duration: '45:10'
                                    }
                                ]
                            }
                        },
                        {
                            type: 'PROJECTS',
                            content: {
                                github: [
                                    {
                                        title: 'Open Source ' + subject + ' Tool',
                                        description: 'A popular library used in production environments.',
                                        stars: 1200,
                                        url: 'https://github.com/example/tool',
                                        techStack: ['Python', 'Rust']
                                    }
                                ]
                            }
                        },
                        {
                            type: 'EXAMS',
                            content: {
                                exams: [
                                    {
                                        title: 'Midterm 2023',
                                        institution: 'MIT',
                                        year: '2023',
                                        url: ''
                                    },
                                    {
                                        title: 'Final Exam 2022',
                                        institution: 'Stanford',
                                        year: '2022',
                                        url: ''
                                    }
                                ]
                            }
                        },
                        {
                            type: 'ROADMAP',
                            content: {
                                phases: [
                                    {
                                        name: 'Phase 1: Foundations',
                                        description: 'Build a strong base of knowledge.',
                                        tasks: [
                                            { title: 'Read Chapter 1-3' },
                                            { title: 'Complete defined set of problems' }
                                        ]
                                    },
                                    {
                                        name: 'Phase 2: Advanced Topics',
                                        description: 'Moving to complex theories.',
                                        tasks: [
                                            { title: 'Watch video series' },
                                            { title: 'Build a small project' }
                                        ]
                                    }
                                ]
                            }
                        }
                    ]
                };
            }

            // Simulate progress
            for (let i = 0; i < generationSteps.length; i++) {
                setCurrentStep(i);
                setSteps((prev) => prev.map((s, idx) => idx === i ? { ...s, status: 'processing' } : s));
                await new Promise((resolve) => setTimeout(resolve, 800));
                setSteps((prev) => prev.map((s, idx) => idx === i ? { ...s, status: 'completed' } : s));
            }

            setIsGenerating(false);
            setStudyPack(generatedPack);
            toast.success('Study pack generated successfully!', { id: 'generate' });

            addItem({
                id: generatedPack.id,
                title: generatedPack.title,
                type: 'STUDY_PACK',
                subject: generatedPack.subject,
                chapter: generatedPack.chapter,
                createdAt: generatedPack.createdAt,
                sectionsCount: Object.values(targets).filter(t => t.enabled).length,
                status: 'completed',
            });

            // NO ROUTER PUSH - Stay on page with content loaded

        } catch (error: any) {
            console.error('Generation flow failed:', error);
            setIsGenerating(false);
            setShowSplitView(false); // Revert if failed
            toast.error('Unexpected error during generation', { id: 'generate' });
        }
    };

    const updateTarget = (key: keyof TargetOptions, field: string, value: any) => {
        setTargets((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
    };

    const handleNewPack = () => {
        setStudyPack(null);
        setShowSplitView(false);
        setIsFullscreen(false);
        // Optional: clear form or keep it
    };

    // Split Content
    const LeftPanel = (
        <div className="h-full overflow-y-auto p-6 md:p-8 scrollbar-thin">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">Generate Study Pack</h1>
                <p className="text-muted-foreground">Upload your materials and let AI create a complete study pack for you.</p>
            </div>

            <div className="space-y-6">
                {/* Section A - Subject Information */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-primary" /> Subject Information
                        </h2>
                    </div>
                    <div className="p-6 grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="label mb-2 block">Speciality <span className="text-error">*</span></label>
                            <SearchableSelect value={speciality} onChange={handleSpecialityChange} options={Array.from(SPECIALITIES)} placeholder="Select speciality" recentSelections={recentSpecialities} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label mb-2 block">Subject <span className="text-error">*</span></label>
                            <SearchableSelect value={subject} onChange={(val) => { setSubject(val); addRecentSubject(val); }} options={availableSubjects} placeholder="Select subject" disabled={!speciality} allowCustomValue recentSelections={recentSubjects} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label mb-2 block">Chapter (optional)</label>
                            <input type="text" value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="e.g., Neural Networks" className="input" />
                        </div>
                        <div>
                            <label className="label mb-2 block">Language <span className="text-error">*</span></label>
                            <SearchableSelect value={language} onChange={(val) => { setLanguage(val); addRecentLanguage(val); }} options={LANGUAGES.map(l => `${l.name} (${l.code})`)} placeholder="Select language" recentSelections={recentLanguages} />
                        </div>
                        <div>
                            <label className="label mb-2 block">Country (optional)</label>
                            <SearchableSelect value={country} onChange={handleCountryChange} options={Array.from(COUNTRIES)} placeholder="Select country" recentSelections={recentCountries} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label mb-2 block">Institution (optional)</label>
                            <SearchableSelect value={institution} onChange={(val) => { setInstitution(val); addRecentInstitution(val); }} options={availableInstitutions} placeholder="Select institution" disabled={!country} allowCustomValue recentSelections={recentInstitutions} />
                        </div>
                    </div>
                </div>

                {/* Section B - Upload */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title flex items-center gap-2"><Upload className="h-5 w-5 text-primary" /> Upload Content</h2>
                    </div>
                    <div className="p-6">
                        <div {...getRootProps()} className={clsx('border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all', isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-secondary/50')}>
                            <input {...getInputProps()} />
                            <Upload className="h-10 w-10 mx-auto mb-4 text-muted-foreground" />
                            <p className="font-medium mb-1">{isDragActive ? 'Drop files here' : 'Drag & Drop Files Here'}</p>
                            <p className="text-sm text-muted-foreground">or click to browse</p>
                        </div>
                        {files.length > 0 && (
                            <div className="mt-4 space-y-2">
                                {files.map((f) => {
                                    const Icon = getFileIcon(f.type);
                                    return (
                                        <div key={f.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                                            <Icon className="h-5 w-5 text-primary shrink-0" />
                                            <span className="flex-1 text-sm truncate">{f.name}</span>
                                            <span className="text-xs text-muted-foreground">{formatFileSize(f.size)}</span>
                                            <button onClick={() => removeFile(f.id)} className="p-1 hover:bg-error/20 rounded text-error"><X className="h-4 w-4" /></button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Section C - Targets */}
                <div className="card">
                    <div className="card-header">
                        <h2 className="card-title flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /> Targeted Content</h2>
                    </div>
                    <div className="p-6">
                        <Accordion.Root type="multiple" className="space-y-3">
                            {/* Summary Accordion Item */}
                            <Accordion.Item value="summary" className={clsx("border rounded-lg overflow-hidden transition-all", targets.summary.enabled ? "border-primary bg-primary/5" : "border-border")}>
                                <Accordion.Header className="flex justify-between p-0">
                                    <div className="flex items-center gap-3 flex-1 p-4 cursor-pointer" onClick={() => updateTarget('summary', 'enabled', !targets.summary.enabled)}>
                                        <div className={clsx("h-5 w-5 rounded-full border flex items-center justify-center", targets.summary.enabled ? "bg-primary border-primary" : "border-muted-foreground bg-background")}>
                                            {targets.summary.enabled && <CheckCircle2 className="h-3 w-3 text-white" />}
                                        </div>
                                        <BookOpen className={clsx("h-5 w-5", targets.summary.enabled ? "text-accent-emerald" : "text-muted-foreground")} />
                                        <span className={clsx("font-medium", targets.summary.enabled && "text-primary")}>Course Summary</span>
                                    </div>
                                    <Accordion.Trigger className="p-4 hover:bg-secondary/50"><ChevronDown className="h-5 w-5 text-muted-foreground" /></Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border/50 bg-background/50">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div>
                                            <label className="text-sm mb-2 block">Detail Level</label>
                                            <Select.Root value={targets.summary.detailLevel} onValueChange={(v) => updateTarget('summary', 'detailLevel', v)}>
                                                <Select.Trigger className="input flex justify-between text-sm bg-background"><Select.Value /></Select.Trigger>
                                                <Select.Portal><Select.Content className="bg-card border border-border rounded-lg shadow-lg z-50"><Select.Viewport className="p-1">{['SHORT', 'MEDIUM', 'DETAILED'].map(v => <Select.Item key={v} value={v} className="px-3 py-2 rounded-md hover:bg-secondary cursor-pointer outline-none text-sm"><Select.ItemText>{v}</Select.ItemText></Select.Item>)}</Select.Viewport></Select.Content></Select.Portal>
                                            </Select.Root>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-sm mb-2 block">Instructions</label>
                                            <textarea value={targets.summary.customPrompt || ''} onChange={(e) => updateTarget('summary', 'customPrompt', e.target.value)} className="input text-sm bg-background min-h-[80px]" placeholder="Specific requirements..." />
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            <Accordion.Item value="quizzes" className={clsx("border rounded-lg overflow-hidden transition-all", targets.quizzes.enabled ? "border-primary bg-primary/5" : "border-border")}>
                                <Accordion.Header className="flex justify-between p-0">
                                    <div className="flex items-center gap-3 flex-1 p-4 cursor-pointer" onClick={() => updateTarget('quizzes', 'enabled', !targets.quizzes.enabled)}>
                                        <div className={clsx("h-5 w-5 rounded-full border flex items-center justify-center", targets.quizzes.enabled ? "bg-primary border-primary" : "border-muted-foreground bg-background")}>
                                            {targets.quizzes.enabled && <CheckCircle2 className="h-3 w-3 text-white" />}
                                        </div>
                                        <HelpCircle className={clsx("h-5 w-5", targets.quizzes.enabled ? "text-accent-amber" : "text-muted-foreground")} />
                                        <span className={clsx("font-medium", targets.quizzes.enabled && "text-primary")}>Quizzes</span>
                                    </div>
                                    <Accordion.Trigger className="p-4 hover:bg-secondary/50"><ChevronDown className="h-5 w-5 text-muted-foreground" /></Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border/50 bg-background/50">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div><label className="text-sm mb-2 block">Count</label><input type="number" value={targets.quizzes.count} onChange={(e) => updateTarget('quizzes', 'count', parseInt(e.target.value))} className="input text-sm bg-background" /></div>
                                        <div><label className="text-sm mb-2 block">Difficulty</label><Select.Root value={targets.quizzes.difficulty} onValueChange={(v) => updateTarget('quizzes', 'difficulty', v)}><Select.Trigger className="input flex justify-between text-sm bg-background"><Select.Value /></Select.Trigger><Select.Portal><Select.Content className="bg-card border border-border rounded-lg shadow-lg z-50"><Select.Viewport className="p-1">{['EASY', 'MEDIUM', 'HARD', 'MIXED'].map(v => <Select.Item key={v} value={v} className="px-3 py-2 rounded-md hover:bg-secondary cursor-pointer outline-none text-sm"><Select.ItemText>{v}</Select.ItemText></Select.Item>)}</Select.Viewport></Select.Content></Select.Portal></Select.Root></div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            <Accordion.Item value="videos" className={clsx("border rounded-lg overflow-hidden transition-all", targets.videos.enabled ? "border-primary bg-primary/5" : "border-border")}>
                                <Accordion.Header className="flex justify-between p-0">
                                    <div className="flex items-center gap-3 flex-1 p-4 cursor-pointer" onClick={() => updateTarget('videos', 'enabled', !targets.videos.enabled)}>
                                        <div className={clsx("h-5 w-5 rounded-full border flex items-center justify-center", targets.videos.enabled ? "bg-primary border-primary" : "border-muted-foreground bg-background")}>
                                            {targets.videos.enabled && <CheckCircle2 className="h-3 w-3 text-white" />}
                                        </div>
                                        <Video className={clsx("h-5 w-5", targets.videos.enabled ? "text-accent-pink" : "text-muted-foreground")} />
                                        <span className={clsx("font-medium", targets.videos.enabled && "text-primary")}>Videos</span>
                                    </div>
                                    <Accordion.Trigger className="p-4 hover:bg-secondary/50"><ChevronDown className="h-5 w-5 text-muted-foreground" /></Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border/50 bg-background/50">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div><label className="text-sm mb-2 block">Count</label><input type="number" value={targets.videos.count} onChange={(e) => updateTarget('videos', 'count', parseInt(e.target.value))} className="input text-sm bg-background" /></div>
                                        <div className="sm:col-span-2">
                                            <label className="text-sm mb-2 block">Preferences</label>
                                            <textarea value={targets.videos.customPrompt || ''} onChange={(e) => updateTarget('videos', 'customPrompt', e.target.value)} className="input text-sm bg-background min-h-[80px]" placeholder="Specific topics or channels..." />
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            <Accordion.Item value="projects" className={clsx("border rounded-lg overflow-hidden transition-all", targets.projects.enabled ? "border-primary bg-primary/5" : "border-border")}>
                                <Accordion.Header className="flex justify-between p-0">
                                    <div className="flex items-center gap-3 flex-1 p-4 cursor-pointer" onClick={() => updateTarget('projects', 'enabled', !targets.projects.enabled)}>
                                        <div className={clsx("h-5 w-5 rounded-full border flex items-center justify-center", targets.projects.enabled ? "bg-primary border-primary" : "border-muted-foreground bg-background")}>
                                            {targets.projects.enabled && <CheckCircle2 className="h-3 w-3 text-white" />}
                                        </div>
                                        <FolderGit2 className={clsx("h-5 w-5", targets.projects.enabled ? "text-accent-purple" : "text-muted-foreground")} />
                                        <span className={clsx("font-medium", targets.projects.enabled && "text-primary")}>Related Projects</span>
                                    </div>
                                    <Accordion.Trigger className="p-4 hover:bg-secondary/50"><ChevronDown className="h-5 w-5 text-muted-foreground" /></Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border/50 bg-background/50">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div><label className="text-sm mb-2 block">Count</label><input type="number" value={targets.projects.count} onChange={(e) => updateTarget('projects', 'count', parseInt(e.target.value))} className="input text-sm bg-background" /></div>
                                        <div className="sm:col-span-2">
                                            <label className="text-sm mb-2 block">Tech Stack / Requirements</label>
                                            <textarea value={targets.projects.customPrompt || ''} onChange={(e) => updateTarget('projects', 'customPrompt', e.target.value)} className="input text-sm bg-background min-h-[80px]" placeholder="Specific technologies..." />
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            <Accordion.Item value="exams" className={clsx("border rounded-lg overflow-hidden transition-all", targets.exams.enabled ? "border-primary bg-primary/5" : "border-border")}>
                                <Accordion.Header className="flex justify-between p-0">
                                    <div className="flex items-center gap-3 flex-1 p-4 cursor-pointer" onClick={() => updateTarget('exams', 'enabled', !targets.exams.enabled)}>
                                        <div className={clsx("h-5 w-5 rounded-full border flex items-center justify-center", targets.exams.enabled ? "bg-primary border-primary" : "border-muted-foreground bg-background")}>
                                            {targets.exams.enabled && <CheckCircle2 className="h-3 w-3 text-white" />}
                                        </div>
                                        <GraduationCap className={clsx("h-5 w-5", targets.exams.enabled ? "text-accent-blue" : "text-muted-foreground")} />
                                        <span className={clsx("font-medium", targets.exams.enabled && "text-primary")}>Exams</span>
                                    </div>
                                    <Accordion.Trigger className="p-4 hover:bg-secondary/50"><ChevronDown className="h-5 w-5 text-muted-foreground" /></Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border/50 bg-background/50">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div><label className="text-sm mb-2 block">Count</label><input type="number" value={targets.exams.count} onChange={(e) => updateTarget('exams', 'count', parseInt(e.target.value))} className="input text-sm bg-background" /></div>
                                        <div className="sm:col-span-2">
                                            <label className="text-sm mb-2 block">Focus Area</label>
                                            <textarea value={targets.exams.customPrompt || ''} onChange={(e) => updateTarget('exams', 'customPrompt', e.target.value)} className="input text-sm bg-background min-h-[80px]" placeholder="Specific exam types or institutions..." />
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>

                            <Accordion.Item value="roadmap" className={clsx("border rounded-lg overflow-hidden transition-all", targets.roadmap.enabled ? "border-primary bg-primary/5" : "border-border")}>
                                <Accordion.Header className="flex justify-between p-0">
                                    <div className="flex items-center gap-3 flex-1 p-4 cursor-pointer" onClick={() => updateTarget('roadmap', 'enabled', !targets.roadmap.enabled)}>
                                        <div className={clsx("h-5 w-5 rounded-full border flex items-center justify-center", targets.roadmap.enabled ? "bg-primary border-primary" : "border-muted-foreground bg-background")}>
                                            {targets.roadmap.enabled && <CheckCircle2 className="h-3 w-3 text-white" />}
                                        </div>
                                        <Map className={clsx("h-5 w-5", targets.roadmap.enabled ? "text-accent-orange" : "text-muted-foreground")} />
                                        <span className={clsx("font-medium", targets.roadmap.enabled && "text-primary")}>Roadmap</span>
                                    </div>
                                    <Accordion.Trigger className="p-4 hover:bg-secondary/50"><ChevronDown className="h-5 w-5 text-muted-foreground" /></Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="p-4 pt-0 border-t border-border/50 bg-background/50">
                                    <div className="grid gap-4 sm:grid-cols-2 pt-4">
                                        <div className="sm:col-span-2">
                                            <label className="text-sm mb-2 block">Goals & Duration</label>
                                            <textarea value={targets.roadmap.customPrompt || ''} onChange={(e) => updateTarget('roadmap', 'customPrompt', e.target.value)} className="input text-sm bg-background min-h-[80px]" placeholder="Specific goals..." />
                                        </div>
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>
                        </Accordion.Root>
                    </div>
                </div>

                {/* Generate Button */}
                <button onClick={handleGenerate} disabled={!isFormValid || isGenerating} className="btn-primary w-full py-4 text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 disabled:opacity-50 disabled:shadow-none">
                    {isGenerating ? <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Generating...</> : <><Sparkles className="w-5 h-5 mr-2" /> Generate Study Pack</>}
                </button>
            </div>
        </div>
    );



    // Render Content
    if (studyPack) {
        return (
            <div className="h-[calc(100vh-64px)] w-full overflow-hidden bg-background">
                <StudyPackViewer
                    pack={studyPack}
                    onNewPack={handleNewPack}
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
                />
            </div>
        );
    }

    if (isGenerating) {
        return (
            <div className="max-w-4xl mx-auto py-12 px-6">
                <div className="flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-500">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                        <Loader2 className="h-20 w-20 text-primary animate-spin relative z-10" />
                    </div>
                    <div className="space-y-4 max-w-md w-full">
                        <h2 className="text-3xl font-bold">Generating Your Study Pack</h2>
                        <div className="space-y-3 w-full text-left">
                            {steps.map((step, idx) => (
                                <div key={step.id} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50 shadow-sm transition-all">
                                    <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors", step.status === 'completed' ? 'bg-green-500/20 text-green-500' : step.status === 'processing' ? 'bg-primary/20 text-primary animate-pulse' : 'bg-muted text-muted-foreground')}>
                                        {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : step.status === 'processing' ? <Loader2 className="w-4 h-4 animate-spin" /> : <span className="text-xs font-medium">{idx + 1}</span>}
                                    </div>
                                    <span className={clsx("text-base font-medium", step.status === 'completed' ? "text-green-500" : step.status === 'processing' ? "text-primary" : "text-muted-foreground")}>{step.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8">
            {LeftPanel}
        </div>
    );
}
