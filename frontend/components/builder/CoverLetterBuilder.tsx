'use client';

import { useState } from 'react';
import { Sparkles, Download, Copy, RefreshCw, PenTool } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { ResizableSplitter } from '@/components/ui/ResizableSplitter';
import { readFileContent, parseCVText, ParsedCVData } from '@/lib/file-parser';

export default function CoverLetterBuilder() {
    const [formData, setFormData] = useState({
        jobTitle: '',
        company: '',
        hiringManager: '',
        candidateName: '',
        candidateEmail: '',
        candidatePhone: '',
        tone: 'Professional'
    });

    const [generatedContent, setGeneratedContent] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const [cvFile, setCvFile] = useState<File | null>(null);
    const [parsedCvData, setParsedCvData] = useState<ParsedCVData | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setCvFile(file);
            toast.success(`CV Uploaded: ${file.name}`);

            try {
                const text = await readFileContent(file);
                const parsed = parseCVText(text);
                setParsedCvData(parsed);
                // Auto-fill available fields if empty
                if (parsed.email && !formData.candidateEmail) {
                    setFormData(prev => ({ ...prev, candidateEmail: parsed.email || '' }));
                }
                if (parsed.phone && !formData.candidatePhone) {
                    setFormData(prev => ({ ...prev, candidatePhone: parsed.phone || '' }));
                }
                toast.success('CV analyzed! Data ready for generation.');
            } catch (err) {
                console.error(err);
                toast.error('Failed to analyze CV content.');
            }
        }
    };

    const generateCoverLetter = () => {
        if (!formData.jobTitle || !formData.company || !formData.candidateName) {
            toast.error('Please fill in at least Job Title, Company, and Your Name.');
            return;
        }

        setIsGenerating(true);

        // Simulate AI Delay & Analysis
        setTimeout(() => {
            const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
            const greeting = formData.hiringManager ? `Dear ${formData.hiringManager},` : `Dear Hiring Manager at ${formData.company},`;

            // Skill extraction from parsed data
            let skills = '[Key Skills]';
            let experience = '[Relevant Experience]';
            let cvSummary = '';

            if (parsedCvData) {
                if (parsedCvData.skills && parsedCvData.skills.length > 0) {
                    skills = parsedCvData.skills.join(', ');
                }
                cvSummary = parsedCvData.summary || '';
                if (cvSummary.toLowerCase().includes('engineer')) experience = 'Engineering';
                else if (cvSummary.toLowerCase().includes('developer')) experience = 'Software Development';
                else if (cvSummary.toLowerCase().includes('marketing')) experience = 'Marketing';
            }

            // Tone adjustments
            let openingLine = `I am writing to express my strong interest in the ${formData.jobTitle} position at ${formData.company}.`;
            let closingLine = `Thank you for considering my application.`;

            switch (formData.tone) {
                case 'Enthusiastic':
                    openingLine = `I was thrilled to see the opening for ${formData.jobTitle} at ${formData.company}!`;
                    closingLine = `I would love the opportunity to bring my energy and skills to your team.`;
                    break;
                case 'Confident':
                    openingLine = `I am writing to apply for the ${formData.jobTitle} role at ${formData.company}, as I am certain my skills match your needs.`;
                    closingLine = `I am confident I can make an immediate impact and look forward to discussing this further.`;
                    break;
                case 'Creative':
                    openingLine = `Innovation and passion are what drive me, which is why I was drawn to the ${formData.jobTitle} role at ${formData.company}.`;
                    break;
            }

            const content = `
${formData.candidateName}
${formData.candidateEmail} | ${formData.candidatePhone}

${date}

${greeting}

${openingLine} With a proven track record in [Relevant Field/Industry] and a passion for ${experience}, I am confident in my ability to contribute effectively to your team.

Throughout my career, I have honed my skills in ${skills}, allowing me to deliver high-quality results in fast-paced environments. I am particularly drawn to ${formData.company}'s commitment to [Company Value/Mission], which aligns perfectly with my professional goals.

In my previous role, I successfully [Achievement 1], which resulted in [Outcome]. I am eager to bring this same level of dedication and strategic thinking to the ${formData.jobTitle} role.

${closingLine}

Sincerely,

${formData.candidateName}
            `.trim();

            setGeneratedContent(content);
            setIsGenerating(false);
            toast.success('Cover Letter generated! You can now edit it directly.');
        }, 2000);
    };

    const LeftPanel = (
        <div className="flex flex-col gap-4 overflow-y-auto h-full pr-2 p-4">
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-primary">
                    <PenTool className="w-5 h-5" />
                    <h2 className="font-bold text-lg">Job Details</h2>
                </div>

                <div className="space-y-3">
                    <div>
                        <label className="label mb-1">Target Job Title</label>
                        <input
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="e.g. Senior Frontend Developer"
                        />
                    </div>
                    <div>
                        <label className="label mb-1">Company Name</label>
                        <input
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="e.g. Onyx AI"
                        />
                    </div>
                    <div>
                        <label className="label mb-1">Hiring Manager (Optional)</label>
                        <input
                            name="hiringManager"
                            value={formData.hiringManager}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="e.g. Jane Doe"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                <h2 className="font-bold text-lg mb-4 text-primary">Your Info</h2>
                <div className="space-y-3">
                    {/* CV Upload Section */}
                    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10 hover:bg-secondary/20 transition-colors text-center cursor-pointer relative group">
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center justify-center gap-2">
                            {cvFile ? (
                                <>
                                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                        <PenTool className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-medium text-foreground">{cvFile.name}</span>
                                    <span className="text-xs text-muted-foreground">Click to replace</span>
                                </>
                            ) : (
                                <>
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <Download className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-medium text-foreground">Upload your CV</span>
                                    <span className="text-xs text-muted-foreground">We'll analyze your skills for better results</span>
                                </>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="label mb-1">Full Name</label>
                        <input
                            name="candidateName"
                            value={formData.candidateName}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="e.g. John Smith"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="label mb-1">Email</label>
                            <input
                                name="candidateEmail"
                                value={formData.candidateEmail}
                                onChange={handleInputChange}
                                className="input"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="label mb-1">Phone</label>
                            <input
                                name="candidatePhone"
                                value={formData.candidatePhone}
                                onChange={handleInputChange}
                                className="input"
                                placeholder="+1 234 567 890"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                <h2 className="font-bold text-lg mb-4 text-primary">AI Settings</h2>
                <div className="space-y-3">
                    <div>
                        <label className="label mb-1">Tone</label>
                        <select
                            name="tone"
                            value={formData.tone}
                            onChange={handleInputChange}
                            className="input"
                        >
                            <option>Professional</option>
                            <option>Enthusiastic</option>
                            <option>Confident</option>
                            <option>Creative</option>
                        </select>
                    </div>
                    <button
                        onClick={generateCoverLetter}
                        disabled={isGenerating}
                        className="btn-primary w-full mt-2 gap-2"
                    >
                        {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        {isGenerating ? 'Generating...' : 'Generate with AI'}
                    </button>
                </div>
            </div>
        </div>
    );

    const RightPanel = (
        <div className="flex flex-col bg-card rounded-xl shadow-lg border border-border overflow-hidden h-full relative m-4 ml-0">
            {/* Toolbar */}
            <div className="h-12 bg-secondary/10 border-b border-border flex items-center justify-between px-4 shrink-0">
                <div className="text-sm font-medium text-muted-foreground">Live Preview</div>
                <div className="flex items-center gap-2">
                    <button
                        className="btn-ghost text-muted-foreground gap-2 h-8"
                        onClick={() => {
                            navigator.clipboard.writeText(generatedContent);
                            toast.success('Copied to clipboard');
                        }}
                        disabled={!generatedContent}
                    >
                        <Copy className="w-4 h-4" /> Copy
                    </button>
                    <button
                        className="btn-secondary text-secondary-foreground gap-2 h-8"
                        onClick={() => toast.success('Downloaded as PDF (Simulated)')}
                        disabled={!generatedContent}
                    >
                        <Download className="w-4 h-4" /> Export PDF
                    </button>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 overflow-y-auto p-8 bg-secondary/5">
                <div className="max-w-[700px] mx-auto bg-white min-h-[800px] p-10 shadow-sm transition-all">
                    {generatedContent ? (
                        <textarea
                            className="w-full h-full resize-none outline-none border-none text-gray-900 font-serif text-[1.1rem] leading-relaxed bg-transparent"
                            value={generatedContent}
                            onChange={(e) => setGeneratedContent(e.target.value)}
                            spellCheck={false}
                            style={{ minHeight: '700px' }}
                        />
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground/50">
                            <FileTextPlaceholder />
                            <p className="mt-4 text-lg font-medium">Fill in the details and click Generate</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="h-full w-full">
            <ResizableSplitter
                leftPanel={LeftPanel}
                rightPanel={RightPanel}
                initialLeftWidth={35}
                minLeftWidth={20}
                maxLeftWidth={60}
            />
        </div>
    );
}

const FileTextPlaceholder = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="64"
        height="64"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" x2="8" y1="13" y2="13" />
        <line x1="16" x2="8" y1="17" y2="17" />
        <line x1="10" x2="8" y1="9" y2="9" />
    </svg>
);
