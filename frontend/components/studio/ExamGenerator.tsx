'use client';

import { useState, useEffect } from 'react';
import { FileText, Download, Sliders, BrainCircuit, Upload, CheckCircle2, AlertCircle, School, BookOpen, ToggleLeft, ToggleRight, FileJson, Play, Timer, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { ResizableSplitter } from '@/components/ui/ResizableSplitter';
import { readFileContent } from '@/lib/file-parser';
import { jsPDF } from 'jspdf';

interface ExamConfig {
    subject: string;
    questionCount: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    bloomsLevel: 'Remembering' | 'Applying' | 'Analyzing';
    types: {
        mcq: boolean;
        trueFalse: boolean;
        essay: boolean;
    };
    sourceText: string;
    // Header Config
    schoolName: string;
    instructions: string;
    showAnswerKey: boolean;
    // New Feature
    focusPoints: string;
}

export default function ExamGenerator() {
    const [config, setConfig] = useState<ExamConfig>({
        subject: '',
        questionCount: 10,
        difficulty: 'Medium',
        bloomsLevel: 'Applying',
        types: { mcq: true, trueFalse: true, essay: false },
        sourceText: '',
        schoolName: '',
        instructions: 'Answer all questions. Time limit: 60 minutes.',
        showAnswerKey: false,
        focusPoints: ''
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedExam, setGeneratedExam] = useState<any>(null);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [viewMode, setViewMode] = useState<'student' | 'teacher'>('student');

    // Interactive Mode State
    const [isTakingExam, setIsTakingExam] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [examDuration, setExamDuration] = useState(0); // seconds

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isTakingExam) {
            interval = setInterval(() => setExamDuration(prev => prev + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isTakingExam]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setUploadedFile(file);
            try {
                const text = await readFileContent(file);
                setConfig(prev => ({ ...prev, sourceText: text }));
                toast.success('Notes uploaded successfully!');
            } catch (err) {
                toast.error('Failed to read file.');
            }
        }
    };

    const generateExam = () => {
        if (!config.subject && !uploadedFile) {
            toast.error('Please enter a subject or upload notes.');
            return;
        }
        setIsGenerating(true);

        // Simulation of AI generation with Bloom's Taxonomy + Focus Points awareness
        setTimeout(() => {
            const focusTopics = config.focusPoints ? config.focusPoints.split(',').map(s => s.trim()) : [];

            const mockQuestions = Array.from({ length: config.questionCount }).map((_, i) => {
                const type = i % 3 === 0 ? 'MCQ' : (i % 3 === 1 ? 'True/False' : 'Essay');
                let questionText = '';

                // Incorporate Focus Points if available
                const topic = focusTopics.length > 0 ? focusTopics[i % focusTopics.length] : config.subject;

                // Mock text generation based on Bloom's
                switch (config.bloomsLevel) {
                    case 'Remembering': questionText = `Identify the primary characteristics of ${topic}...`; break;
                    case 'Applying': questionText = `Demonstrate how ${topic} is utilized in real-world scenarios...`; break;
                    case 'Analyzing': questionText = `Critically analyze the impact of ${topic} on modern practices...`; break;
                }

                return {
                    id: i + 1,
                    type,
                    question: `${questionText}`,
                    options: type === 'MCQ' ? ['Option A', 'Option B', 'Option C', 'Option D'] : undefined,
                    correctAnswer: type === 'MCQ' ? 'Option B' : (type === 'True/False' ? 'True' : 'Model Answer: Key points include...'),
                    explanation: `Detailed explanation regarding ${topic} at the ${config.bloomsLevel} level.`
                };
            });

            setGeneratedExam({
                title: `${config.subject || 'Final'} Exam`,
                date: new Date().toLocaleDateString(),
                schoolName: config.schoolName || 'Onyx High School',
                instructions: config.instructions,
                questions: mockQuestions
            });
            setIsGenerating(false);
            setViewMode('student');
            toast.success('Exam generated successfully!');
        }, 2000);
    };

    const downloadPDF = () => {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        let y = 20;

        // --- Helper: Header ---
        const drawHeader = (titleSuffix = '') => {
            doc.setFontSize(18);
            doc.text(generatedExam.schoolName, pageWidth / 2, y, { align: 'center' });
            y += 10;
            doc.setFontSize(14);
            doc.text(`${generatedExam.title} ${titleSuffix}`, pageWidth / 2, y, { align: 'center' });
            y += 10;
            doc.setFontSize(10);
            doc.text(`Instructions: ${generatedExam.instructions}`, 15, y);
            y += 10;
            doc.line(15, y, pageWidth - 15, y);
            y += 10;
        };

        // --- Student Version ---
        drawHeader();
        doc.setFontSize(11);

        generatedExam.questions.forEach((q: any) => {
            if (y > pageHeight - 30) { doc.addPage(); y = 20; }
            doc.setFont(undefined, 'bold');
            doc.text(`${q.id}. ${q.question}`, 15, y);
            doc.setFont(undefined, 'normal');
            y += 7;

            if (q.options) {
                q.options.forEach((opt: string) => {
                    doc.text(`   [ ] ${opt}`, 15, y);
                    y += 5;
                });
            } else if (q.type === 'True/False') {
                doc.text(`   [ ] True   [ ] False`, 15, y);
                y += 5;
            } else {
                // Essay lines
                y += 30;
            }
            y += 5;
        });

        // --- Teacher Version (Answer Key) ---
        if (config.showAnswerKey) {
            doc.addPage();
            y = 20;
            drawHeader('(Answer Key)');
            doc.setFontSize(11);

            generatedExam.questions.forEach((q: any) => {
                if (y > pageHeight - 40) { doc.addPage(); y = 20; }

                doc.setFont(undefined, 'bold');
                doc.text(`${q.id}. ${q.question}`, 15, y);
                y += 6;
                doc.setFont(undefined, 'normal');

                doc.setTextColor(0, 150, 0); // Green for answer
                doc.text(`Correct: ${q.correctAnswer}`, 15, y);
                doc.setTextColor(0, 0, 0);
                y += 6;

                doc.setFontSize(10);
                doc.text(`Explanation: ${q.explanation}`, 15, y);
                doc.setFontSize(11);
                y += 10;
            });
        }

        doc.save(`${config.subject.replace(/\s+/g, '_')}_exam.pdf`);
    };

    const downloadJSON = () => {
        if (!generatedExam) return;
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(generatedExam, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", `${config.subject.replace(/\s+/g, '_')}_exam.json`);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        toast.success("JSON exported successfully");
    };

    const startExam = () => {
        if (!generatedExam) return;
        setIsTakingExam(true);
        setExamDuration(0);
        setCurrentQuestionIndex(0);
        setUserAnswers({});
    };

    const submitExam = () => {
        setIsTakingExam(false);
        setViewMode('teacher');
        toast.success(`Exam submitted! Time: ${formatTime(examDuration)}`);
    };

    // --- Interactive Exam Overlay ---
    if (isTakingExam && generatedExam) {
        const currentQ = generatedExam.questions[currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / generatedExam.questions.length) * 100;

        return (
            <div className="fixed inset-0 z-50 bg-background flex flex-col">
                {/* Header */}
                <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                            <span className="font-bold text-lg">{generatedExam.title}</span>
                            <span className="text-xs text-muted-foreground">Question {currentQuestionIndex + 1} of {generatedExam.questions.length}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-secondary px-3 py-1 rounded-full flex items-center gap-2 font-mono text-sm">
                            <Timer className="w-4 h-4" />
                            {formatTime(examDuration)}
                        </div>
                        <button onClick={() => setIsTakingExam(false)} className="btn-secondary p-2 rounded-full">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-secondary h-1">
                    <div className="bg-primary h-full transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>

                {/* Question Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-12 flex justify-center">
                    <div className="w-full max-w-3xl space-y-8">
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{currentQ.type}</span>
                            <h2 className="text-2xl md:text-3xl font-bold leading-tight">{currentQ.question}</h2>
                        </div>

                        <div className="space-y-3">
                            {currentQ.options && currentQ.options.map((opt: string, idx: number) => (
                                <button
                                    key={idx}
                                    onClick={() => setUserAnswers(prev => ({ ...prev, [currentQ.id]: opt }))}
                                    className={clsx(
                                        "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 group",
                                        userAnswers[currentQ.id] === opt
                                            ? "border-primary bg-primary/5 shadow-sm"
                                            : "border-border hover:border-primary/50 hover:bg-secondary/50"
                                    )}
                                >
                                    <div className={clsx(
                                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                        userAnswers[currentQ.id] === opt ? "border-primary bg-primary text-white" : "border-muted-foreground group-hover:border-primary"
                                    )}>
                                        {userAnswers[currentQ.id] === opt && <div className="w-2 h-2 bg-white rounded-full" />}
                                    </div>
                                    <span className="text-lg">{opt}</span>
                                </button>
                            ))}

                            {currentQ.type === 'True/False' && ['True', 'False'].map((opt) => (
                                <button
                                    key={opt}
                                    onClick={() => setUserAnswers(prev => ({ ...prev, [currentQ.id]: opt }))}
                                    className={clsx(
                                        "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 group",
                                        userAnswers[currentQ.id] === opt
                                            ? "border-primary bg-primary/5 shadow-sm"
                                            : "border-border hover:border-primary/50 hover:bg-secondary/50"
                                    )}
                                >
                                    <div className={clsx(
                                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                        userAnswers[currentQ.id] === opt ? "border-primary bg-primary text-white" : "border-muted-foreground group-hover:border-primary"
                                    )}>
                                        {userAnswers[currentQ.id] === opt && <div className="w-2 h-2 bg-white rounded-full" />}
                                    </div>
                                    <span className="text-lg">{opt}</span>
                                </button>
                            ))}

                            {currentQ.type === 'Essay' && (
                                <textarea
                                    className="w-full min-h-[200px] p-4 rounded-xl border-2 border-border bg-transparent focus:border-primary focus:outline-none resize-none"
                                    placeholder="Type your answer here..."
                                    value={userAnswers[currentQ.id] || ''}
                                    onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentQ.id]: e.target.value }))}
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Controls */}
                <div className="h-20 border-t border-border bg-card px-6 flex items-center justify-between">
                    <button
                        onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                        disabled={currentQuestionIndex === 0}
                        className="btn-secondary gap-2"
                    >
                        <ChevronLeft className="w-4 h-4" /> Previous
                    </button>

                    {currentQuestionIndex === generatedExam.questions.length - 1 ? (
                        <button onClick={submitExam} className="btn-primary gap-2 bg-green-600 hover:bg-green-700">
                            Submit Exam <CheckCircle2 className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestionIndex(prev => Math.min(generatedExam.questions.length - 1, prev + 1))}
                            className="btn-primary gap-2"
                        >
                            Next <ChevronRight className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        );
    }

    // --- Panels (Standard Mode) ---
    const LeftPanel = (
        <div className="flex flex-col gap-6 p-6 h-full overflow-y-auto bg-card text-card-foreground">
            <div className="flex items-center gap-2 mb-2">
                <BrainCircuit className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Exam Configuration</h2>
            </div>

            {/* Source Input */}
            <div className="space-y-4">
                <div className="p-6 border-2 border-dashed border-border rounded-xl bg-secondary/10 hover:bg-secondary/20 transition-all text-center relative group">
                    <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        {uploadedFile ? (
                            <>
                                <CheckCircle2 className="w-8 h-8 text-green-500" />
                                <span className="text-sm font-medium text-foreground max-w-[200px] truncate">{uploadedFile.name}</span>
                                <span className="text-xs">Click to replace</span>
                            </>
                        ) : (
                            <>
                                <Upload className="w-8 h-8 opacity-50" />
                                <span className="text-sm font-medium">Upload Notes or Course Material</span>
                                <span className="text-xs opacity-70">PDF, DOCX, TXT supported</span>
                            </>
                        )}
                    </div>
                </div>

                <div>
                    <label className="label mb-1">Subject / Topic</label>
                    <input
                        className="input"
                        placeholder="e.g. Advanced Calculus, World History"
                        value={config.subject}
                        onChange={(e) => setConfig({ ...config, subject: e.target.value })}
                    />
                </div>

                {/* Focus Points Input (NEW) */}
                <div>
                    <label className="label mb-1 flex items-center justify-between">
                        Focus Points
                        <span className="text-xs font-normal text-muted-foreground bg-secondary px-2 rounded">Optional</span>
                    </label>
                    <textarea
                        className="input min-h-[80px]"
                        placeholder="Enter specific topics to focus on, separated by commas... (e.g. Limits, Derivatives, Integrals)"
                        value={config.focusPoints}
                        onChange={(e) => setConfig({ ...config, focusPoints: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground mt-1">Specific sub-topics to prioritize in generation.</p>
                </div>
            </div>

            <div className="border-t border-border my-2" />

            {/* School & Header Info */}
            <div className="space-y-3">
                <div className="flex items-center gap-2 mb-1 text-muted-foreground">
                    <School className="w-4 h-4" />
                    <span className="text-sm font-medium uppercase tracking-wider">Header Info</span>
                </div>
                <input
                    className="input"
                    placeholder="School / University Name"
                    value={config.schoolName}
                    onChange={(e) => setConfig({ ...config, schoolName: e.target.value })}
                />
                <textarea
                    className="input min-h-[60px]"
                    placeholder="Exam Instructions (e.g. No calculators allowed)"
                    value={config.instructions}
                    onChange={(e) => setConfig({ ...config, instructions: e.target.value })}
                />
            </div>

            <div className="border-t border-border my-2" />

            {/* Pedagogical Settings */}
            <div className="space-y-4">
                <div>
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <BookOpen className="w-4 h-4" />
                        <span className="text-sm font-medium uppercase tracking-wider">Cognitive Level</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {['Remembering', 'Applying', 'Analyzing'].map(level => (
                            <button
                                key={level}
                                onClick={() => setConfig({ ...config, bloomsLevel: level as any })}
                                className={clsx(
                                    "px-2 py-2 rounded-lg text-xs font-medium border transition-all truncate",
                                    config.bloomsLevel === level
                                        ? "bg-accent-purple/20 text-accent-purple border-accent-purple"
                                        : "bg-secondary text-muted-foreground border-transparent hover:border-primary/30"
                                )}
                                title={level}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex justify-between mb-2">
                        <label className="label">Question Count</label>
                        <span className="text-sm font-mono bg-secondary px-2 rounded">{config.questionCount}</span>
                    </div>
                    <input
                        type="range" min="5" max="50" step="5"
                        value={config.questionCount}
                        onChange={(e) => setConfig({ ...config, questionCount: parseInt(e.target.value) })}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="label mb-2">Difficulty</label>
                    <div className="grid grid-cols-3 gap-2">
                        {['Easy', 'Medium', 'Hard'].map(level => (
                            <button
                                key={level}
                                onClick={() => setConfig({ ...config, difficulty: level as any })}
                                className={clsx(
                                    "px-3 py-2 rounded-lg text-sm font-medium border transition-all",
                                    config.difficulty === level
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-secondary/50 text-muted-foreground border-transparent hover:border-primary/50"
                                )}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/10 border border-border">
                <input
                    type="checkbox"
                    checked={config.showAnswerKey}
                    onChange={() => setConfig(prev => ({ ...prev, showAnswerKey: !prev.showAnswerKey }))}
                    className="w-4 h-4 rounded border-gray-300 text-primary"
                />
                <span className="text-sm font-medium">Generate Answer Key</span>
            </div>

            <button
                onClick={generateExam}
                disabled={isGenerating}
                className="btn-primary w-full py-3 mt-auto gap-2 text-lg"
            >
                {isGenerating ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <FileText className="w-5 h-5" />}
                {isGenerating ? 'Generating...' : 'Generate Exam'}
            </button>
        </div>
    );

    const RightPanel = (
        <div className="h-full bg-secondary/10 p-8 overflow-y-auto flex flex-col items-center relative">
            <div className="w-full max-w-4xl flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <h3 className="text-lg font-medium text-muted-foreground">Preview</h3>
                    {generatedExam && (
                        <div className="bg-card rounded-lg p-1 flex gap-1 border border-border">
                            <button
                                onClick={() => setViewMode('student')}
                                className={clsx("px-3 py-1 rounded text-sm transition-colors", viewMode === 'student' ? "bg-primary text-white" : "hover:bg-secondary")}
                            >
                                Student
                            </button>
                            <button
                                onClick={() => setViewMode('teacher')}
                                disabled={!config.showAnswerKey}
                                className={clsx("px-3 py-1 rounded text-sm transition-colors", viewMode === 'teacher' ? "bg-primary text-white" : "hover:bg-secondary disabled:opacity-50")}
                            >
                                Teacher (Key)
                            </button>
                        </div>
                    )}
                </div>
                <div className="flex gap-2">
                    {generatedExam && (
                        <button onClick={startExam} className="btn-primary gap-2 text-sm bg-accent-purple hover:bg-accent-purple/90">
                            <Play className="w-4 h-4" /> Take Exam
                        </button>
                    )}
                    <button
                        onClick={downloadJSON}
                        disabled={!generatedExam}
                        className="btn-outline gap-2 text-sm"
                    >
                        <FileJson className="w-4 h-4" /> JSON
                    </button>
                    <button
                        onClick={downloadPDF}
                        disabled={!generatedExam}
                        className="btn-secondary gap-2 text-sm"
                    >
                        <Download className="w-4 h-4" /> PDF
                    </button>
                </div>
            </div>

            <div className="bg-white text-black w-full max-w-[210mm] min-h-[297mm] p-[20mm] shadow-xl rounded-sm">
                {generatedExam ? (
                    <div className="space-y-8">
                        <div className="text-center border-b-2 border-black pb-4 mb-8">
                            <h2 className="text-xl font-bold uppercase">{generatedExam.schoolName}</h2>
                            <h1 className="text-3xl font-bold uppercase tracking-wider mb-2">{generatedExam.title}</h1>
                            <div className="flex justify-between text-sm uppercase font-semibold mt-4">
                                <span>Subject: {config.subject || 'General'}</span>
                                <span>Time: 60 mins</span>
                                <span>Date: {generatedExam.date}</span>
                            </div>
                            <div className="text-left mt-4 text-sm italic border-t pt-2">
                                Instructions: {generatedExam.instructions}
                            </div>
                        </div>

                        {viewMode === 'teacher' && (
                            <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-2 rounded mb-4 text-center font-bold">
                                ANSWER KEY
                            </div>
                        )}

                        <div className="space-y-6">
                            {generatedExam.questions.map((q: any) => (
                                <div key={q.id} className="break-inside-avoid">
                                    <div className="flex gap-2 font-medium text-lg mb-2">
                                        <span className="text-gray-500">{q.id}.</span>
                                        <p>{q.question}</p>
                                    </div>

                                    {/* Options */}
                                    {q.options && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-8">
                                            {q.options.map((opt: string, i: number) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <div className={clsx("w-4 h-4 border border-black rounded-full flex items-center justify-center", viewMode === 'teacher' && q.correctAnswer === opt && "bg-green-500 border-green-500")} >
                                                        {viewMode === 'teacher' && q.correctAnswer === opt && <div className="w-2 h-2 bg-white rounded-full" />}
                                                    </div>
                                                    <span className={clsx(viewMode === 'teacher' && q.correctAnswer === opt && "font-bold text-green-700")}>{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* True/False UI */}
                                    {q.type === 'True/False' && (
                                        <div className="flex gap-6 pl-8">
                                            {['True', 'False'].map(opt => (
                                                <div key={opt} className="flex items-center gap-2">
                                                    <div className={clsx("w-4 h-4 border border-black rounded-full", viewMode === 'teacher' && q.correctAnswer === opt && "bg-green-500")} />
                                                    <span className={clsx(viewMode === 'teacher' && q.correctAnswer === opt && "font-bold text-green-700")}>{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Essay Lines */}
                                    {q.type === 'Essay' && viewMode === 'student' && (
                                        <div className="mt-2 pl-8 border-b border-gray-300 h-24" />
                                    )}

                                    {/* Teacher Explanation */}
                                    {viewMode === 'teacher' && (
                                        <div className="mt-2 ml-8 p-3 bg-gray-50 text-sm border-l-4 border-green-500">
                                            <span className="font-bold block mb-1">Correct Answer: {q.correctAnswer}</span>
                                            {q.explanation}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 min-h-[500px]">
                        <FileText className="w-16 h-16 mb-4 opacity-20" />
                        <p className="text-lg font-medium">Configure and generate to preview exam</p>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <ResizableSplitter
            leftPanel={LeftPanel}
            rightPanel={RightPanel}
            initialLeftWidth={30}
            minLeftWidth={25}
            maxLeftWidth={45}
        />
    );
}
