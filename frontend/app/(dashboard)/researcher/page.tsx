'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, FileText, BookOpen, Share2, Download, Bookmark, ExternalLink, Filter, Lightbulb, FlaskConical, Atom, BrainCircuit, Globe, ChevronRight, Zap, Rocket, Plus, ArrowUp, X, Sparkles, Book, ChevronDown, Monitor, Folder, File, Paperclip, PlusCircle, BarChart2, History, Trash2, MoreVertical } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';

// --- Types ---
interface Resource {
    id: string;
    type: 'paper' | 'patent' | 'code' | 'dataset';
    title: string;
    authors: string[];
    venue: string;
    year: string;
    citations: number;
    abstract: string;
    tags: string[];
    pdfUrl?: string;
    codeUrl?: string;
}

interface ChatSession {
    id: string;
    title: string;
    date: string;
    preview: string;
}

// --- Mock Data ---
const SCIENTIFIC_DB: Resource[] = [
    {
        id: '1', type: 'paper',
        title: 'Deep Residual Learning for Image Recognition',
        authors: ['Kaiming He', 'Xiangyu Zhang', 'Shaoqing Ren', 'Jian Sun'],
        venue: 'CVPR 2016', year: '2016', citations: 152300,
        abstract: 'Deep residual networks framework for easier training of substantially deeper neural networks. We explicitly reformulate the layers as learning residual functions with reference to the layer inputs, instead of learning unreferenced functions.',
        tags: ['Computer Vision', 'Deep Learning', 'ResNet']
    },
    {
        id: '2', type: 'paper',
        title: 'Attention Is All You Need',
        authors: ['Ashish Vaswani', 'Noam Shazeer', 'Niki Parmar', 'et al.'],
        venue: 'NeurIPS 2017', year: '2017', citations: 85000,
        abstract: 'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms.',
        tags: ['NLP', 'Transformers', 'Attention']
    },
    {
        id: '3', type: 'code',
        title: 'PyTorch: An Imperative Style, High-Performance Deep Learning Library',
        authors: ['Adam Paszke', 'Sam Gross', 'Francisco Massa', 'et al.'],
        venue: 'NeurIPS 2019', year: '2019', citations: 29000,
        abstract: 'PyTorch is a machine learning library that provides two high-level features: Tensor computation (like NumPy) with strong GPU acceleration and Deep neural networks built on a tape-based autograd system.',
        tags: ['Framework', 'Python', 'Machine Learning']
    },
    {
        id: '4', type: 'dataset',
        title: 'ImageNet: A Large-Scale Hierarchical Image Database',
        authors: ['Jia Deng', 'Wei Dong', 'Richard Socher', 'et al.'],
        venue: 'CVPR 2009', year: '2009', citations: 95000,
        abstract: 'We present ImageNet, a large-scale ontology of images built upon the backbone of the WordNet structure. ImageNet aims to offer tens of millions of cleanly sorted images for most of the concepts in the WordNet hierarchy.',
        tags: ['Dataset', 'Computer Vision']
    },
    {
        id: '5', type: 'patent',
        title: 'System and method for processing data using artificial neural networks',
        authors: ['Google LLC'],
        venue: 'US Patent 10,123,456', year: '2018', citations: 450,
        abstract: 'A system for processing data using an artificial neural network includes receiving input data, processing the input data through multiple layers of the neural network, and generating an output.',
        tags: ['Patent', 'Neural Networks', 'Hardware']
    }
];

const MOCK_HISTORY: ChatSession[] = [
    { id: '1', title: 'Transformer Architecture Analysis', date: 'Today, 10:23 AM', preview: 'Analyzing the self-attention mechanism...' },
    { id: '2', title: 'CRISPR Applications in 2024', date: 'Yesterday', preview: 'Recent breakthroughs in gene editing...' },
    { id: '3', title: 'Dark Matter Theories', date: 'Dec 4', preview: 'Comparing WIMPs vs Axions...' },
];

const QuickPill = ({ icon: Icon, label, hot, onClick }: { icon: any, label: string, hot?: boolean, onClick?: () => void }) => (
    <button onClick={onClick} className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full shadow-sm hover:shadow hover:border-primary/30 transition-all group">
        <Icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
        <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">{label}</span>
        {hot && <span className="text-[10px] font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded">Beta</span>}
    </button>
);

function Activity(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
    );
}

export default function ResearcherPage() {
    // --- State ---
    const [query, setQuery] = useState('');
    const [activeType, setActiveType] = useState<Resource['type'] | 'all'>('all');
    const [results, setResults] = useState<Resource[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Sidebar & Modals
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);

    // Attachments
    const [attachments, setAttachments] = useState<File[]>([]);
    const [attachMenuOpen, setAttachMenuOpen] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);
    const folderRef = useRef<HTMLInputElement>(null);

    // Limits
    const MAX_ATTACHMENTS_PER_CHAT = 5;
    const MAX_ATTACHMENTS_DAILY = 15;

    // UI States
    const [mode, setMode] = useState<'flash' | 'expert'>('expert');
    const [sourceMenuOpen, setSourceMenuOpen] = useState(false);
    const [selectedSource, setSelectedSource] = useState('Global Index');

    useEffect(() => {
        setMounted(true);
    }, []);

    // --- Logic ---
    const getDailyUsage = () => {
        if (typeof window === 'undefined') return 0;
        const stored = localStorage.getItem('onyx_daily_attachments');
        if (stored) {
            const { date, count } = JSON.parse(stored);
            if (date === new Date().toDateString()) return count;
        }
        return 0;
    };

    const updateDailyUsage = (addedCount: number) => {
        const current = getDailyUsage();
        localStorage.setItem('onyx_daily_attachments', JSON.stringify({
            date: new Date().toDateString(),
            count: current + addedCount
        }));
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        if (attachments.length + files.length > MAX_ATTACHMENTS_PER_CHAT) {
            toast.error(`Limit exceeded: Max ${MAX_ATTACHMENTS_PER_CHAT} attachments per chat (Free Tier).`);
            return;
        }

        const dailyUsage = getDailyUsage();
        if (dailyUsage + files.length > MAX_ATTACHMENTS_DAILY) {
            toast.error(`Daily limit exceeded: Max ${MAX_ATTACHMENTS_DAILY} attachments per day (Free Tier).`);
            return;
        }

        setAttachments(prev => [...prev, ...files]);
        updateDailyUsage(files.length);
        toast.success(`Attached ${files.length} items.`);
        setAttachMenuOpen(false);
        if (e.target) e.target.value = '';
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSearch = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!query.trim()) return;

        setIsSearching(true);
        setHasSearched(true);

        setTimeout(() => {
            const filtered = SCIENTIFIC_DB.filter(r =>
                (activeType === 'all' || r.type === activeType) &&
                (r.title.toLowerCase().includes(query.toLowerCase()) ||
                    r.abstract.toLowerCase().includes(query.toLowerCase()) ||
                    r.tags.some(t => t.toLowerCase().includes(query.toLowerCase())))
            );
            setResults(filtered.length > 0 ? filtered : SCIENTIFIC_DB);
            setIsSearching(false);
        }, 800);
    };

    const handleNewChat = () => {
        // Save current chat logic here (mocked)
        if (hasSearched && query) {
            toast.success('Previous chat saved to history');
        }

        // Reset State
        setQuery('');
        setResults([]);
        setHasSearched(false);
        setAttachments([]);
        setIsSearching(false);
        setActiveType('all');
    };

    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-background font-sans relative">

            {/* Hidden Inputs */}
            <input type="file" multiple className="hidden" ref={fileRef} onChange={handleFileUpload} />
            <input
                type="file"
                {...{ webkitdirectory: "", directory: "" } as any}
                className="hidden"
                ref={folderRef}
                onChange={handleFileUpload}
            />

            {/* Main Content */}
            <div className={clsx(
                "flex-1 flex flex-col relative transition-all duration-300",
                isHistoryOpen ? "pr-80" : "pr-0"
            )}>

                {/* Background Gradients */}
                <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

                {/* Top Control Bar */}
                <div className="absolute top-4 right-6 left-6 flex justify-between items-center z-20">
                    <div /> {/* Spacer */}
                    <div className="flex items-center gap-3 bg-card/50 backdrop-blur-md p-1.5 rounded-full border border-border shadow-sm">
                        <button
                            onClick={handleNewChat}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:shadow-md hover:scale-105 transition-all"
                        >
                            <PlusCircle className="w-4 h-4" />
                            New Chat
                        </button>

                        <div className="w-[1px] h-6 bg-border mx-1" />

                        <button
                            onClick={() => setIsAnalyticsOpen(true)}
                            className="p-2 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-full transition-colors"
                            title="Analytics"
                        >
                            <BarChart2 className="w-5 h-5" />
                        </button>

                        <button
                            onClick={() => setIsHistoryOpen(!isHistoryOpen)}
                            className={clsx(
                                "p-2 rounded-full transition-colors relative",
                                isHistoryOpen ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                            title="History"
                        >
                            <History className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-rounded-full scrollbar-track-transparent">
                    <div className="max-w-4xl mx-auto px-6 pt-24 pb-12 flex flex-col items-center min-h-full">

                        {/* Welcome Message */}
                        {!hasSearched && (
                            <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                                    <Sparkles className="w-4 h-4" />
                                    <span>Research Assistant v2.0</span>
                                </div>
                                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 mb-4 tracking-tight">
                                    What would you like to discover?
                                </h1>
                                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                                    Unlock the world's knowledge with Onyx Intelligence. Access millions of papers, patents, and datasets instantly.
                                </p>
                            </div>
                        )}

                        {/* Search Input */}
                        <div className={clsx(
                            "w-full bg-card border border-border rounded-3xl shadow-lg transition-all duration-500 relative z-20 group",
                            hasSearched ? "mb-8 bg-card/50 backdrop-blur-sm sticky top-4" : "mb-12 hover:shadow-xl hover:border-primary/20"
                        )}>
                            <textarea
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSearch();
                                    }
                                }}
                                placeholder="Ask any scientific question, search papers, or explore concepts..."
                                className="w-full bg-transparent p-6 pb-20 outline-none resize-none min-h-[140px] text-lg placeholder:text-muted-foreground/50 rounded-3xl"
                            />

                            {/* Attachments Display */}
                            {attachments.length > 0 && (
                                <div className="px-6 pb-16 flex flex-wrap gap-2">
                                    {attachments.map((file, i) => (
                                        <div key={i} className="flex items-center gap-2 bg-secondary/50 border border-border px-3 py-1.5 rounded-lg text-xs animate-in zoom-in-50">
                                            {file.name.includes('.') ? <File className="w-3.5 h-3.5 text-primary" /> : <Folder className="w-3.5 h-3.5 text-amber-500" />}
                                            <span className="max-w-[150px] truncate">{file.name}</span>
                                            <button onClick={() => removeAttachment(i)} className="hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Input Toolbar */}
                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pl-2">
                                <div className="flex items-center gap-2">
                                    {/* Mode Toggle */}
                                    <div className="flex bg-secondary/50 rounded-full p-1 border border-border/50">
                                        <button
                                            onClick={() => setMode('flash')}
                                            className={clsx("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all", mode === 'flash' ? "bg-card shadow text-foreground" : "text-muted-foreground hover:text-foreground")}
                                        >
                                            <Zap className="w-3.5 h-3.5" /> Flash
                                        </button>
                                        <button
                                            onClick={() => setMode('expert')}
                                            className={clsx("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all", mode === 'expert' ? "bg-card shadow text-primary" : "text-muted-foreground hover:text-foreground")}
                                        >
                                            <Rocket className="w-3.5 h-3.5" /> Expert
                                        </button>
                                    </div>

                                    {/* Source Dropdown */}
                                    <div className="relative">
                                        <button
                                            onClick={() => setSourceMenuOpen(!sourceMenuOpen)}
                                            className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-secondary/50 rounded-full transition-colors border border-transparent hover:border-border"
                                        >
                                            <Book className="w-4 h-4" />
                                            {selectedSource}
                                            <ChevronDown className="w-3 h-3 opacity-50" />
                                        </button>

                                        {sourceMenuOpen && (
                                            <div className="absolute bottom-full left-0 mb-2 w-48 bg-popover border border-border rounded-xl shadow-xl overflow-hidden p-1 slide-in-from-bottom-2 fade-in animate-in z-50">
                                                {['Global Index', 'Onyx Curated', 'Patents Only', 'Code Repos Only'].map(s => (
                                                    <button
                                                        key={s}
                                                        onClick={() => { setSelectedSource(s); setSourceMenuOpen(false); }}
                                                        className="w-full text-left px-3 py-2 text-xs hover:bg-secondary rounded-lg transition-colors flex items-center justify-between group"
                                                    >
                                                        {s}
                                                        {selectedSource === s && <Sparkles className="w-3 h-3 text-primary" />}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-2 relative">
                                        <button
                                            onClick={() => setAttachMenuOpen(!attachMenuOpen)}
                                            className={clsx("p-2.5 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors", attachMenuOpen && "bg-secondary text-foreground")}
                                            title="Upload Context"
                                        >
                                            <Plus className="w-5 h-5 transition-transform duration-300" style={{ transform: attachMenuOpen ? 'rotate(45deg)' : 'none' }} />
                                        </button>

                                        {/* Attachment Menu */}
                                        {attachMenuOpen && (
                                            <div className="absolute bottom-full right-0 mb-2 w-48 bg-popover border border-border rounded-xl shadow-xl overflow-hidden p-1 slide-in-from-bottom-2 fade-in animate-in z-50 origin-bottom-right">
                                                <button onClick={() => fileRef.current?.click()} className="w-full text-left px-3 py-2 text-xs hover:bg-secondary rounded-lg transition-colors flex items-center gap-2">
                                                    <Paperclip className="w-3.5 h-3.5 text-blue-500" /> Upload Files
                                                </button>
                                                <button onClick={() => folderRef.current?.click()} className="w-full text-left px-3 py-2 text-xs hover:bg-secondary rounded-lg transition-colors flex items-center gap-2">
                                                    <Folder className="w-3.5 h-3.5 text-amber-500" /> Upload Folder
                                                </button>
                                                <div className="h-[1px] bg-border my-1" />
                                                <div className="px-3 py-1 text-[10px] text-muted-foreground text-center">
                                                    Free Plan: {MAX_ATTACHMENTS_DAILY - getDailyUsage()} left today
                                                </div>
                                            </div>
                                        )}
                                        <button
                                            onClick={() => handleSearch()}
                                            disabled={!query.trim() || isSearching}
                                            className={clsx(
                                                "p-2.5 rounded-full transition-all duration-300",
                                                query.trim() ? "bg-primary text-primary-foreground shadow-md hover:scale-105" : "bg-secondary text-muted-foreground cursor-not-allowed"
                                            )}
                                        >
                                            {isSearching ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <ArrowUp className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Starters */}
                        {!hasSearched && (
                            <div className="flex flex-wrap justify-center gap-3 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100 opacity-0 fill-mode-forwards">
                                <QuickPill icon={Globe} label="Try SciencePedia" onClick={() => { setQuery("Search SciencePedia for relevant papers..."); handleSearch(); }} />
                                <QuickPill icon={FlaskConical} label="General Q&A" onClick={() => { setQuery("What are the latest breakthroughs in..."); }} />
                                <QuickPill icon={Atom} label="SciMaster" onClick={() => { setQuery("Explain Quantum Entanglement..."); handleSearch(); }} />
                                <QuickPill icon={BookOpen} label="LitTalk" onClick={() => { setQuery("Summarize recent literature on..."); }} />
                                <QuickPill icon={Activity} label="Medical Mode" hot onClick={() => { setQuery("Medical research regarding..."); }} />
                            </div>
                        )}

                        {/* Search Results */}
                        {hasSearched && (
                            <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
                                <div className="flex items-center justify-between pb-4 border-b border-border">
                                    <h2 className="text-xl font-bold flex items-center gap-2">
                                        <Sparkles className="w-5 h-5 text-primary" />
                                        {isSearching ? "Thinking..." : "Research Results"}
                                    </h2>
                                    <div className="flex gap-2">
                                        {['All', 'Papers', 'Code', 'Datasets'].map(t => (
                                            <button
                                                key={t}
                                                onClick={() => setActiveType(t === 'All' ? 'all' : t.toLowerCase() as any)}
                                                className={clsx(
                                                    "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                                                    (activeType === 'all' && t === 'All') || activeType === t.toLowerCase()
                                                        ? "bg-secondary text-foreground font-semibold"
                                                        : "text-muted-foreground hover:bg-secondary/50"
                                                )}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {isSearching ? (
                                    <div className="space-y-4">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="h-40 rounded-xl bg-secondary/30 animate-pulse" />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="grid gap-4">
                                        {results.map(res => (
                                            <div key={res.id} className="group bg-card border border-border/50 hover:border-primary/30 rounded-xl p-5 hover:bg-primary/[0.02] transition-all cursor-pointer">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex items-center gap-2 text-xs mb-2">
                                                        <span className={clsx(
                                                            "px-2 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]",
                                                            res.type === 'paper' && "bg-blue-500/10 text-blue-600",
                                                            res.type === 'code' && "bg-emerald-500/10 text-emerald-600",
                                                            res.type === 'patent' && "bg-amber-500/10 text-amber-600",
                                                        )}>{res.type}</span>
                                                        <span className="text-muted-foreground">•</span>
                                                        <span className="text-muted-foreground">{res.venue}</span>
                                                        <span className="text-muted-foreground">•</span>
                                                        <span className="text-muted-foreground">{res.year}</span>
                                                    </div>
                                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button className="p-1.5 hover:bg-secondary rounded text-muted-foreground hover:text-primary"><Bookmark className="w-4 h-4" /></button>
                                                        <button className="p-1.5 hover:bg-secondary rounded text-muted-foreground hover:text-primary"><Download className="w-4 h-4" /></button>
                                                    </div>
                                                </div>
                                                <h3 className="text-lg font-serif font-semibold text-primary mb-2 group-hover:underline decoration-primary/30 underline-offset-2">{res.title}</h3>
                                                <p className="text-sm text-foreground/80 leading-relaxed line-clamp-2 mb-3">{res.abstract}</p>
                                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                    <div className="flex gap-2">
                                                        {res.tags.slice(0, 3).map(tag => (
                                                            <span key={tag} className="px-2 py-1 bg-secondary rounded text-[10px]">{tag}</span>
                                                        ))}
                                                    </div>
                                                    <span>{res.citations.toLocaleString()} citations</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Sidebar: History */}
            <div className={clsx(
                "fixed top-16 bottom-0 right-0 w-80 bg-card/95 backdrop-blur-xl border-l border-border transition-transform duration-300 z-[100] shadow-2xl flex flex-col",
                isHistoryOpen ? "translate-x-0" : "translate-x-full"
            )}>
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-semibold flex items-center gap-2">
                        <History className="w-4 h-4 text-primary" />
                        Research History
                    </h3>
                    <button onClick={() => setIsHistoryOpen(false)} className="p-1 hover:bg-secondary rounded text-muted-foreground">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {MOCK_HISTORY.map(session => (
                        <div key={session.id} className="group p-3 rounded-lg hover:bg-secondary/50 cursor-pointer border border-transparent hover:border-border transition-all">
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-medium text-sm truncate pr-2">{session.title}</h4>
                                <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                                    <button className="p-1 hover:text-primary"><MoreVertical className="w-3 h-3" /></button>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-1 mb-1">{session.preview}</p>
                            <span className="text-[10px] text-muted-foreground/70">{session.date}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Analytics Modal Overlay */}
            {isAnalyticsOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
                    <div className="bg-card w-full max-w-2xl rounded-3xl border border-border shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
                        <button onClick={() => setIsAnalyticsOpen(false)} className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-full">
                            <X className="w-5 h-5" />
                        </button>

                        <div className="mb-8">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <BarChart2 className="w-6 h-6 text-primary" />
                                Research Analytics
                            </h2>
                            <p className="text-muted-foreground">Usage statistics and limit tracking.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="p-4 bg-secondary/30 rounded-2xl border border-border">
                                <h3 className="text-sm font-medium text-muted-foreground mb-1">Daily Attachments</h3>
                                <div className="flex items-end gap-2">
                                    <span className="text-3xl font-bold">{getDailyUsage()}</span>
                                    <span className="text-muted-foreground mb-1">/ {MAX_ATTACHMENTS_DAILY}</span>
                                </div>
                                <div className="w-full h-2 bg-secondary rounded-full mt-3 overflow-hidden">
                                    <div className="h-full bg-primary transition-all" style={{ width: `${(getDailyUsage() / MAX_ATTACHMENTS_DAILY) * 100}%` }} />
                                </div>
                            </div>
                            <div className="p-4 bg-secondary/30 rounded-2xl border border-border">
                                <h3 className="text-sm font-medium text-muted-foreground mb-1">Papers Analyzed</h3>
                                <div className="flex items-end gap-2">
                                    <span className="text-3xl font-bold">142</span>
                                    <span className="text-sm text-green-500 mb-1 flex items-center">
                                        <ArrowUp className="w-3 h-3 mr-0.5" /> 12%
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 bg-secondary/30 rounded-2xl border border-border col-span-2">
                                <h3 className="text-sm font-medium text-muted-foreground mb-3">Topic Distribution</h3>
                                <div className="flex gap-2">
                                    {['AI', 'Biotech', 'Physics', 'Chemistry'].map((t, i) => (
                                        <div key={t} className="h-2 rounded-full flex-1" style={{ backgroundColor: `hsl(${i * 60}, 70%, 50%)`, opacity: 0.8 }} />
                                    ))}
                                </div>
                                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                                    <span>AI (45%)</span>
                                    <span>Biotech (25%)</span>
                                    <span>Physics (20%)</span>
                                    <span>Chemistry (10%)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
