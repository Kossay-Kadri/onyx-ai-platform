'use client';

import { useState } from 'react';
import { Upload, Plus, Trash2, Play, ChevronLeft, ChevronRight, RotateCw, BrainCircuit, X } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { ResizableSplitter } from '@/components/ui/ResizableSplitter';
import { readFileContent } from '@/lib/file-parser';

interface Flashcard {
    id: string;
    front: string;
    back: string;
}

export default function FlashcardCreator() {
    const [deckName, setDeckName] = useState('New Deck');
    const [cards, setCards] = useState<Flashcard[]>([]);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isStudyMode, setIsStudyMode] = useState(false);
    const [isFlipped, setIsFlipped] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // --- Inputs ---
    const addCard = () => {
        setCards([...cards, { id: Date.now().toString(), front: '', back: '' }]);
    };

    const updateCard = (id: string, field: 'front' | 'back', value: string) => {
        setCards(cards.map(c => c.id === id ? { ...c, [field]: value } : c));
    };

    const removeCard = (id: string) => {
        setCards(cards.filter(c => c.id !== id));
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setUploadedFile(file);
            setIsGenerating(true);
            try {
                const text = await readFileContent(file);
                // Simulation of generating cards from text
                setTimeout(() => {
                    const newCards = [
                        { id: 'gen1', front: 'What is the main topic of the uploaded file?', back: 'Based on the file content: ' + text.substring(0, 50) + '...' },
                        { id: 'gen2', front: 'Define Key Concept 1', back: 'Definition extracted from text...' },
                        { id: 'gen3', front: 'Explain the mechanism of...', back: 'Explanation derived from file...' },
                    ];
                    setCards(prev => [...prev, ...newCards]);
                    setIsGenerating(false);
                    toast.success('Generated 3 flashcards from file!');
                }, 1500);
            } catch (err) {
                toast.error('Failed to process file');
                setIsGenerating(false);
            }
        }
    };

    // --- Study Mode Logic ---
    const nextCard = () => {
        setIsFlipped(false);
        setTimeout(() => setCurrentCardIndex((prev) => (prev + 1) % cards.length), 150);
    };

    const prevCard = () => {
        setIsFlipped(false);
        setTimeout(() => setCurrentCardIndex((prev) => (prev - 1 + cards.length) % cards.length), 150);
    };

    const flipCard = () => setIsFlipped(!isFlipped);

    // --- Panels ---
    const LeftPanel = (
        <div className="flex flex-col h-full bg-card overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-accent-purple" />
                    <input
                        value={deckName}
                        onChange={(e) => setDeckName(e.target.value)}
                        className="bg-transparent font-bold text-lg outline-none w-40"
                    />
                </div>
                <button
                    onClick={() => setIsStudyMode(true)}
                    disabled={cards.length === 0}
                    className="btn-primary text-xs px-3 py-1.5 gap-2"
                >
                    <Play className="w-3 h-3" /> Study
                </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-4">
                {/* Generator */}
                <div className="p-4 border-2 border-dashed border-border rounded-xl bg-secondary/5 hover:bg-secondary/10 transition-colors relative cursor-pointer group">
                    <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <div className="flex flex-col items-center gap-2 text-center">
                        {isGenerating ? <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /> : <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />}
                        <span className="text-sm font-medium">Generate from Notes</span>
                        <span className="text-xs text-muted-foreground">Upload file to auto-create cards</span>
                    </div>
                </div>

                {/* Card List */}
                {cards.map((card, idx) => (
                    <div key={card.id} className="p-3 rounded-lg bg-secondary/10 border border-border group relative">
                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => removeCard(card.id)} className="p-1 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                        <span className="text-xs font-mono text-muted-foreground mb-1 block">Card {idx + 1}</span>
                        <div className="space-y-2">
                            <input
                                placeholder="Front (Question)"
                                value={card.front}
                                onChange={(e) => updateCard(card.id, 'front', e.target.value)}
                                className="input text-sm bg-card"
                            />
                            <textarea
                                placeholder="Back (Answer)"
                                value={card.back}
                                onChange={(e) => updateCard(card.id, 'back', e.target.value)}
                                className="input text-sm bg-card h-16 resize-none"
                            />
                        </div>
                    </div>
                ))}

                <button onClick={addCard} className="w-full py-3 btn-secondary border-dashed border-2 flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground">
                    <Plus className="w-4 h-4" /> Add Card
                </button>
            </div>
        </div>
    );

    const RightPanel = (
        <div className="h-full bg-background relative overflow-hidden flex flex-col items-center justify-center p-8 perspective-1000">
            {/* Background Gradient Mesh */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl pointer-events-none" />

            {isStudyMode && cards.length > 0 ? (
                <div className="z-10 w-full max-w-lg aspect-[3/2] relative group cursor-pointer" onClick={flipCard}>
                    <div className={clsx("w-full h-full transition-all duration-500 transform-style-3d relative shadow-2xl rounded-2xl", isFlipped && "rotate-y-180")}>
                        {/* Front */}
                        <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                            <span className="absolute top-4 left-4 text-xs font-mono text-white/50">FRONT</span>
                            <h3 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">{cards[currentCardIndex].front || 'Empty Card'}</h3>
                            <p className="absolute bottom-4 text-xs text-white/40">Click to flip • Space to flip</p>
                        </div>

                        {/* Back */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                            <span className="absolute top-4 left-4 text-xs font-mono text-indigo-300">BACK</span>
                            <p className="text-xl text-indigo-100 leading-relaxed">{cards[currentCardIndex].back || 'Empty Answer'}</p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="absolute -bottom-20 left-0 right-0 flex justify-center items-center gap-6" onClick={(e) => e.stopPropagation()}>
                        <button onClick={prevCard} className="p-3 rounded-full hover:bg-white/10 transition-colors text-white"><ChevronLeft className="w-6 h-6" /></button>
                        <span className="text-sm font-mono text-white/50">{currentCardIndex + 1} / {cards.length}</span>
                        <button onClick={nextCard} className="p-3 rounded-full hover:bg-white/10 transition-colors text-white"><ChevronRight className="w-6 h-6" /></button>
                    </div>

                    <button onClick={() => setIsStudyMode(false)} className="absolute -top-16 right-0 p-2 text-white/50 hover:text-white" title="Exit Study Mode">
                        <X className="w-6 h-6" />
                    </button>
                </div>
            ) : (
                <div className="text-center opacity-50 z-10 max-w-md">
                    <BrainCircuit className="w-24 h-24 mx-auto mb-6 text-indigo-400 blur-[2px]" />
                    <h2 className="text-3xl font-bold text-foreground mb-2">Flashcard Studio</h2>
                    <p className="text-lg text-muted-foreground">Design your deck on the left, then click "Study" to enter immersive mode.</p>
                </div>
            )}
        </div>
    );

    return (
        <ResizableSplitter
            leftPanel={LeftPanel}
            rightPanel={RightPanel}
            initialLeftWidth={30}
            minLeftWidth={20}
            maxLeftWidth={50}
        />
    );
}
