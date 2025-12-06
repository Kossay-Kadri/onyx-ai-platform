'use client';

import { useState, useRef } from 'react';
import CoverLetterBuilder from '@/components/builder/CoverLetterBuilder';
import ExamGenerator from '@/components/studio/ExamGenerator';
import FlashcardCreator from '@/components/studio/FlashcardCreator';

import { ResizableSplitter } from '@/components/ui/ResizableSplitter';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import {
    FileText,
    PenTool,
    Briefcase as BriefcaseIcon,
    Code,
    Plus,
    Trash2,
    Github,
    Languages,
    Type,
    FolderGit2,
    Eye,
    EyeOff,
    Link as LinkIcon,
    User,
    GraduationCap,
    Download,
    LayoutDashboard,
    BrainCircuit,
    Library,
    Upload,
    ArrowUp,
    ArrowDown,
    List,
    AlignLeft,
    X,
    Mail
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useTheme } from 'next-themes';
import { useDropzone } from 'react-dropzone';
import { readFileContent, parseCVText } from '@/lib/file-parser';

// --- Constants ---
const TOOLS = [
    { id: 'cv', name: 'CV Builder', icon: FileText, description: 'Create ATS-ready resumes' },
    { id: 'cover-letter', name: 'Cover Letter', icon: Mail, description: 'Write perfect cover letters' },
    { id: 'exam', name: 'Exam Generator', icon: PenTool, description: 'Generate practice exams' },
    { id: 'flashcards', name: 'Flashcards', icon: BrainCircuit, description: 'Create study flashcards' },
];

const FONTS = [
    { name: 'Helvetica (Modern)', value: 'helvetica' },
    { name: 'Times (Classic)', value: 'times' },
    { name: 'Courier (Code)', value: 'courier' },
];

// --- CV Builder Component ---
const CVBuilder = () => {
    // Constants
    const LANGUAGE_OPTIONS = ['Arabic', 'English', 'French', 'German', 'Spanish', 'Italian', 'Other'];
    const PROFICIENCY_OPTIONS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native', 'Fluent', 'Intermediate', 'Beginner'];

    const MOCK_PROFILE: CVData = {
        fullName: "Kossay Kadri",
        subtitle: "Aeronautical Engineer",
        email: "kossay.b.med.ka@gmail.com",
        phone: "+216 22626575",
        location: "Bizerte, Tunisia",
        linkedin: "www.linkedin.com/in/kadri-kossay",
        github: "github.com/kossay",
        portfolio: "kossay-portfolio.com",
        summary: "Final-year Aeronautical Engineering student specializing in aerodynamics, structures, and aircraft systems. Looking for a 6-month end-of-studies internship to apply theoretical knowledge.",
        experience: [
            {
                id: '1', role: "Summer Internship", company: "Tunisair Technics", location: "Tunis, Tunisia", dates: "Aug 2023",
                bullets: ["Case Study: Reprogrammed the ATC transponder Mode-S ICAO address.", "Validated configuration on the MCDU ATC page.", "Coordinated with MCDU, ADIRS, and ATC/TCAS systems."]
            },
            {
                id: '2', role: "Introductory Internship", company: "Tunisair Technics", location: "Tunis, Tunisia", dates: "May 2022",
                bullets: ["Observed maintenance operations on A320 and A330 aircraft.", "Gained exposure to aerospace design and maintenance techniques.", "Assisted in structural analysis of composite panels."]
            }
        ],
        education: [
            { id: '1', degree: "B.Eng. in Aeronautical Engineering", university: "Private Higher Institute of Aeronautics and Technology (ESAT)", location: "Tunis, Tunisia", year: "Sep 2023 - Present" },
            { id: '2', degree: "Baccalaureate (High School Diploma)", university: "Ali Bach Hamba Secondary School", location: "Bizerte, Tunisia", year: "Sep 2020 - Jun 2021" }
        ],
        projects: [
            { id: '1', name: "Pilot Ejection Seat Modeling", techStack: "MATLAB/Simulink", description: "Developed a dynamic model of a pilot ejection system to analyze trajectory and biomechanical stress. Optimized thrust parameters for safe deployment." },
            { id: '2', name: "Robotics: All-Terrain and Line Follower", techStack: "Arduino (C/C++)", description: "Designed and built two robots. Used Arduino for sensor reading and motor control, tuned PID controller." }
        ],
        skills: ["CATIA V5, SolidWorks, ANSYS, Abaqus", "MATLAB, Python (NumPy/Matplotlib)", "Arduino (C/C++)", "Technical Documentation, Git/GitHub", "Soft Skills: Teamwork, Communication, Project Coordination"],
        languages: [
            { id: '1', name: "Arabic", proficiency: "Native" },
            { id: '2', name: "French", proficiency: "Bilingual (B2)" },
            { id: '3', name: "English", proficiency: "Advanced (B2)" }
        ],
        certifications: []
    };

    const EXAMPLE_DATA: CVData = {
        fullName: "John Doe", subtitle: "Software Engineer", email: "john.doe@example.com", phone: "+1 234 567 890", location: "San Francisco, CA", linkedin: "linkedin.com/in/johndoe", github: "github.com/johndoe", portfolio: "johndoe.dev", summary: "Passionate software engineer with 5+ years of experience in building scalable web applications. Expert in React, Node.js, and Cloud Architecture.",
        experience: [{ id: 'e1', role: "Senior Developer", company: "Tech Solutions Inc.", location: "New York, NY", dates: "2020 - Present", bullets: ["Led a team of 5 developers.", "Architected microservices.", "Improved performance by 40%."] }, { id: 'e2', role: "Junior Developer", company: "StartUp Co.", location: "Boston, MA", dates: "2018 - 2020", bullets: ["Implemented UI features.", "Fixed critical bugs.", "Collaborated with designers."] }],
        education: [{ id: 'ed1', degree: "B.Sc. Computer Science", university: "MIT", location: "Cambridge, MA", year: "2018" }],
        projects: [{ id: 'p1', name: "E-Commerce Platform", techStack: "Next.js, Stripe", description: "Built a full-featured e-commerce site with payment integration." }],
        skills: ["React, Next.js, TypeScript", "Node.js, Express", "PostgreSQL, MongoDB", "AWS, Docker"],
        languages: [{ id: 'l1', name: "English", proficiency: "Native" }, { id: 'l2', name: "Spanish", proficiency: "Intermediate" }],
        certifications: []
    };

    const [fontSize, setFontSize] = useState(11);
    const [showExamples, setShowExamples] = useState(true);
    const [selectedFont, setSelectedFont] = useState('helvetica');
    const [skillsFormat, setSkillsFormat] = useState<'list' | 'comma'>('comma');
    const [sectionOrder, setSectionOrder] = useState<string[]>(['summary', 'experience', 'projects', 'education', 'skills', 'languages']);

    const [cvData, setCvData] = useState<CVData>({
        fullName: '', subtitle: '', email: '', phone: '', location: '', linkedin: '', github: '', portfolio: '', summary: '', experience: [], education: [], projects: [], skills: [], languages: [], certifications: []
    });

    const [hiddenFields, setHiddenFields] = useState<Record<string, boolean>>({});

    const handleFieldChange = (field: keyof CVData, value: any) => {
        setCvData(prev => ({ ...prev, [field]: value }));
        if (hiddenFields[field]) {
            setHiddenFields(prev => ({ ...prev, [field]: false }));
        }
    };

    const toggleFieldVisibility = (field: keyof CVData) => {
        setHiddenFields(prev => ({ ...prev, [field]: !prev[field] }));
    };

    const handleImportProfile = () => {
        try {
            const savedData = localStorage.getItem('onyx_profile_data');
            if (savedData) {
                const parsed = JSON.parse(savedData);
                // Map Profile Data to CV Data
                const p = parsed.profile || {};
                const mappedCV: CVData = {
                    fullName: p.name || "",
                    subtitle: p.bio ? p.bio.split('.')[0] : "", // Use first sentence of bio as headline
                    email: p.email || "",
                    phone: p.phone || "",
                    location: p.location || "",
                    linkedin: p.linkedin || "",
                    github: p.github || "",
                    portfolio: p.website || "",
                    summary: p.bio || "",
                    experience: (parsed.experience || []).map((e: any) => ({
                        id: e.id ? e.id.toString() : Date.now().toString(),
                        role: e.title || "",
                        company: e.company || "",
                        location: "",
                        dates: `${e.startDate} - ${e.endDate || (e.current ? 'Present' : '')}`,
                        bullets: [e.description || ""]
                    })),
                    education: (parsed.education || []).map((e: any) => ({
                        id: e.id ? e.id.toString() : Date.now().toString(),
                        degree: `${e.degree} in ${e.major}`,
                        university: e.school || "",
                        location: "",
                        year: e.year || ""
                    })),
                    projects: (parsed.projects || []).map((prod: any) => ({
                        id: prod.id ? prod.id.toString() : Date.now().toString(),
                        name: prod.title || "",
                        techStack: (prod.tags || []).join(', '),
                        description: prod.description || ""
                    })),
                    skills: parsed.skills || [],
                    languages: [], // Profile doesn't have languages yet
                    certifications: []
                };

                setCvData(mappedCV);
                toast.success('Imported from Profile!');
            } else {
                setCvData(MOCK_PROFILE);
                toast.info('No profile found, loaded example data.');
            }
        } catch (e) {
            console.error(e);
            setCvData(MOCK_PROFILE);
            toast.error('Failed to load profile, loaded example.');
        }
    };

    // --- Helper for adding items ---
    const addItem = (field: keyof CVData, item: any) => { setCvData(prev => ({ ...prev, [field]: [...(prev[field] as any[]), { ...item, id: Date.now().toString() }] })); };
    const updateItem = (field: keyof CVData, id: string, key: string, value: any) => { setCvData(prev => ({ ...prev, [field]: (prev[field] as any[]).map(item => item.id === id ? { ...item, [key]: value } : item) })); };
    const removeItem = (field: keyof CVData, id: string) => { setCvData(prev => ({ ...prev, [field]: (prev[field] as any[]).filter(item => item.id !== id) })); };

    const moveSection = (index: number, direction: 'up' | 'down') => {
        const newOrder = [...sectionOrder];
        if (direction === 'up' && index > 0) {
            [newOrder[index], newOrder[index - 1]] = [newOrder[index - 1], newOrder[index]];
        } else if (direction === 'down' && index < newOrder.length - 1) {
            [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
        }
        setSectionOrder(newOrder);
    };

    const onDrop = async (acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            try {
                const text = await readFileContent(acceptedFiles[0]);
                if (text) {
                    const parsed = parseCVText(text);
                    setCvData(prev => ({ ...prev, ...parsed }));
                    toast.success('CV parsed! Please review fields.');
                }
            } catch (e) {
                console.error(e);
                toast.error('Failed to parse file. Please try a text-based PDF or DOCX.');
            }
        }
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'], 'text/plain': ['.txt'] },
        maxFiles: 1,
        onDrop
    });

    const generatePDF = () => {
        const doc = new jsPDF();
        const baseSize = fontSize;
        let y = 15;
        const pageHeight = 285;

        // Check for page break helper
        const checkPageBreak = (spaceNeeded: number) => { if (y + spaceNeeded > pageHeight) { doc.addPage(); y = 15; } };

        // Helper for Section Titles
        const addSectionTitle = (title: string) => {
            checkPageBreak(25); // more space check for title block
            y += 5; // Extra spacing before section
            doc.setFont(selectedFont, "bold");
            doc.setFontSize(baseSize * 1.1);
            doc.text(title.toUpperCase(), 15, y);
            y += 2;
            doc.setLineWidth(0.5);
            doc.line(15, y, 195, y);
            y += 8; // Increased spacing after line
        };

        // Render sections based on order
        sectionOrder.forEach(section => {
            if (section === 'summary' && cvData.summary) {
                addSectionTitle("ABOUT ME");
                doc.setFont(selectedFont, "normal");
                doc.setFontSize(baseSize);
                const split = doc.splitTextToSize(cvData.summary, 180);
                checkPageBreak(split.length * 6);
                doc.text(split, 15, y);
                y += (split.length * 6) + 4;
            }

            if (section === 'education' && cvData.education.length > 0) {
                addSectionTitle("EDUCATION");
                cvData.education.forEach(edu => {
                    checkPageBreak(20);
                    // Degree + Year line
                    doc.setFont(selectedFont, "bold");
                    doc.setFontSize(baseSize);
                    doc.text(edu.degree, 15, y);
                    doc.text(edu.year, 195, y, { align: "right" });
                    y += 5;

                    // University + Location line
                    doc.setFont(selectedFont, "normal");
                    doc.text(`${edu.university}, ${edu.location}`, 15, y);
                    y += 8; // Increased spacing between education items
                });
                y += 2; // Extra spacing after section
            }

            if (section === 'experience' && cvData.experience.length > 0) {
                addSectionTitle("EXPERIENCE");
                cvData.experience.forEach(exp => {
                    checkPageBreak(30); // Check enough space for header + 1 or 2 bullets

                    // Role + Dates
                    doc.setFont(selectedFont, "bold"); doc.setFontSize(baseSize);
                    doc.text(`${exp.role} - ${exp.company}`, 15, y);
                    doc.text(exp.dates, 195, y, { align: "right" });
                    y += 5;

                    // Location
                    if (exp.location) {
                        doc.setFont(selectedFont, "italic"); doc.setFontSize(baseSize * 0.9);
                        doc.text(exp.location, 15, y);
                        y += 5;
                    }
                    doc.setFont(selectedFont, "normal"); doc.setFontSize(baseSize);

                    // Bullets
                    exp.bullets.forEach(line => {
                        if (!line) return;
                        const isBullet = line.trim().match(/^[*•-]/);
                        const cleanLine = line.replace(/^[*•-]\s*/, '');

                        if (isBullet) {
                            const t = `• ${cleanLine}`;
                            const s = doc.splitTextToSize(t, 175);
                            checkPageBreak(s.length * 5);
                            doc.setFont(selectedFont, "normal");
                            doc.text(s, 20, y);
                            y += (s.length * 5) + 2; // Increased line spacing for bullets
                        } else {
                            // Render as Header (Bold)
                            checkPageBreak(10);
                            y += 3;
                            doc.setFont(selectedFont, "bold");
                            doc.text(cleanLine, 15, y);
                            y += 6;
                            doc.setFont(selectedFont, "normal");
                        }
                    });
                    y += 6; // Spacing between jobs
                });
            }

            if (section === 'projects' && cvData.projects.length > 0) {
                addSectionTitle("PROJECTS");
                cvData.projects.forEach(p => {
                    checkPageBreak(25);
                    doc.setFont(selectedFont, "bold"); doc.setFontSize(baseSize);
                    doc.text(`• ${p.name} ${p.techStack ? `(${p.techStack})` : ''}`, 15, y);
                    y += 6;
                    doc.setFont(selectedFont, "normal"); doc.setFontSize(baseSize);

                    const lines = p.description.split('\n');
                    lines.forEach(line => {
                        if (!line) return;
                        const isBullet = line.trim().match(/^[*•-]/);
                        const cleanLine = line.replace(/^[*•-]\s*/, '');

                        if (isBullet) {
                            const t = `• ${cleanLine}`;
                            const s = doc.splitTextToSize(t, 175);
                            checkPageBreak(s.length * 5);
                            doc.setFont(selectedFont, "normal");
                            doc.text(s, 20, y);
                            y += (s.length * 5) + 1;
                        } else {
                            if (p.description.includes('\n')) {
                                const s = doc.splitTextToSize(cleanLine, 175);
                                checkPageBreak(s.length * 5);
                                doc.text(s, 20, y);
                                y += (s.length * 5) + 1;
                            } else {
                                const d = doc.splitTextToSize(p.description, 175);
                                doc.text(d, 20, y);
                                y += (d.length * 5) + 1;
                            }
                        }
                    });
                    y += 4;
                });
            }

            if (section === 'skills' && cvData.skills.length > 0) {
                addSectionTitle("SKILLS");
                doc.setFont(selectedFont, "normal");
                doc.setFontSize(baseSize);
                if (skillsFormat === 'comma') {
                    const t = cvData.skills.join(', ');
                    const sp = doc.splitTextToSize(t, 180);
                    checkPageBreak(sp.length * 6);
                    doc.text(sp, 15, y);
                    y += (sp.length * 6) + 4;
                } else {
                    cvData.skills.forEach(s => {
                        if (!s) return;
                        const t = `• ${s}`;
                        const sp = doc.splitTextToSize(t, 180);
                        checkPageBreak(sp.length * 5);
                        doc.text(sp, 15, y);
                        y += (sp.length * 5) + 2;
                    });
                    y += 4;
                }
            }

            if (section === 'languages' && cvData.languages.length > 0) {
                addSectionTitle("LANGUAGE SKILLS");
                doc.setFont(selectedFont, "bold");
                doc.setFontSize(baseSize);
                const t = cvData.languages.map((l: any) => `${l.name}: ${l.proficiency}`).join("    -    ");
                const s = doc.splitTextToSize(t, 180);
                s.forEach((l: string) => {
                    checkPageBreak(10);
                    doc.text(l, 105, y, { align: "center" });
                    y += 6;
                });
            }
        });

        const fileName = cvData.fullName ? `${cvData.fullName.replace(/\s+/g, '_')}_CV_onyx_ai.pdf` : 'My_CV_onyx_ai.pdf';
        doc.save(fileName);
        toast.success('CV downloaded successfully!');
    };

    const PREVIEW_DATA = {
        fullName: cvData.fullName || (!hiddenFields['fullName'] && showExamples ? EXAMPLE_DATA.fullName : ''),
        subtitle: cvData.subtitle || (!hiddenFields['subtitle'] && showExamples ? EXAMPLE_DATA.subtitle : ''),
        email: cvData.email || (!hiddenFields['email'] && showExamples ? EXAMPLE_DATA.email : ''),
        phone: cvData.phone || (!hiddenFields['phone'] && showExamples ? EXAMPLE_DATA.phone : ''),
        location: cvData.location || (!hiddenFields['location'] && showExamples ? EXAMPLE_DATA.location : ''),
        linkedin: cvData.linkedin || (!hiddenFields['linkedin'] && showExamples ? EXAMPLE_DATA.linkedin : ''),
        github: cvData.github || (!hiddenFields['github'] && showExamples ? EXAMPLE_DATA.github : ''),
        portfolio: cvData.portfolio || (!hiddenFields['portfolio'] && showExamples ? EXAMPLE_DATA.portfolio : ''),
        summary: cvData.summary || (!hiddenFields['summary'] && showExamples ? EXAMPLE_DATA.summary : ''),
        experience: cvData.experience.length > 0 ? cvData.experience : (showExamples ? EXAMPLE_DATA.experience : []),
        education: cvData.education.length > 0 ? cvData.education : (showExamples ? EXAMPLE_DATA.education : []),
        projects: cvData.projects.length > 0 ? cvData.projects : (showExamples ? EXAMPLE_DATA.projects : []),
        skills: cvData.skills.length > 0 ? cvData.skills : (showExamples ? EXAMPLE_DATA.skills : []),
        languages: cvData.languages.length > 0 ? cvData.languages : (showExamples ? EXAMPLE_DATA.languages : []),
    };

    const ClearableInput = ({ value, onChange, onToggle, isHidden, placeholder, className, icon: Icon, isTextArea = false }: any) => (
        <div className="relative group overflow-hidden rounded-md">
            {Icon && <Icon className={clsx("absolute left-3 top-3 h-4 w-4 text-muted-foreground z-10", isTextArea && "mt-1")} />}
            {isTextArea ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={clsx(className, Icon && "pl-10", "pr-10")} // Increased pr for button space
                />
            ) : (
                <input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={clsx(className, Icon && "pl-10", "pr-10")} // Increased pr for button space
                />
            )}
            {onToggle && (
                <button
                    onClick={onToggle}
                    className={clsx(
                        "absolute right-0 top-0 h-full aspect-square flex items-center justify-center transition-all z-20",
                        isHidden
                            ? "bg-red-500 text-white opacity-100" // Active (Hidden) State
                            : "bg-transparent text-red-500 hover:bg-red-500 hover:text-white" // Default State
                    )}
                    title={isHidden ? "Show in Preview" : "Hide from Preview"}
                >
                    <X className="h-5 w-5" />
                </button>
            )}
        </div>
    );

    const TextRenderer = ({ value, isPlaceholder, className, style }: { value: string, isPlaceholder: boolean, className?: string, style?: any }) => {
        if (!value) return null;
        return <span className={clsx(className, isPlaceholder && "text-gray-400 opacity-60")} style={style}>{value}</span>;
    };

    const SectionRenderer = ({ section }: { section: string }) => {
        if (section === 'summary' && PREVIEW_DATA.summary) return (
            <div className="mb-5">
                <h2 className={clsx("font-bold border-b border-black mb-2 uppercase text-[1.1em]", !cvData.summary && showExamples && "text-gray-400 border-gray-300")}>About Me</h2>
                <TextRenderer value={PREVIEW_DATA.summary} isPlaceholder={!cvData.summary && showExamples} />
            </div>
        );
        if (section === 'education' && PREVIEW_DATA.education.length > 0) return (
            <div className="mb-5">
                <h2 className={clsx("font-bold border-b border-black mb-2 uppercase text-[1.1em]", cvData.education.length === 0 && showExamples && "text-gray-400 border-gray-300")}>Education</h2>
                {PREVIEW_DATA.education.map((e, i) => (<div key={i} className={clsx("mb-3", cvData.education.length === 0 && showExamples && "text-gray-400")}><div className="flex justify-between font-bold"><span>{e.degree}</span><span>{e.year}</span></div><div>{e.university}, {e.location}</div></div>))}
            </div>
        );
        if (section === 'experience' && PREVIEW_DATA.experience.length > 0) return (
            <div className="mb-5">
                <h2 className={clsx("font-bold border-b border-black mb-2 uppercase text-[1.1em]", cvData.experience.length === 0 && showExamples && "text-gray-400 border-gray-300")}>Experience</h2>
                {PREVIEW_DATA.experience.map((e, i) => (
                    <div key={i} className={clsx("mb-4", cvData.experience.length === 0 && showExamples && "text-gray-400")}>
                        <div className="flex justify-between font-bold"><span>{e.role} - {e.company}</span><span>{e.dates}</span></div>
                        {e.location && <div className="italic text-[0.9em] mb-1">{e.location}</div>}
                        <div className="pl-5">
                            {e.bullets.map((line, bi) => {
                                if (!line) return null;
                                const isBullet = line.trim().match(/^[*•-]/);
                                const cleanLine = line.replace(/^[*•-]\s*/, '');
                                if (isBullet) {
                                    return <li key={bi} className="list-disc">{cleanLine}</li>;
                                } else {
                                    return <h4 key={bi} className="font-bold mt-2 mb-1 -ml-5">{cleanLine}</h4>;
                                }
                            })}
                        </div>
                    </div>
                ))}
            </div>
        );
        if (section === 'projects' && PREVIEW_DATA.projects.length > 0) return (
            <div className="mb-5">
                <h2 className={clsx("font-bold border-b border-black mb-2 uppercase text-[1.1em]", cvData.projects.length === 0 && showExamples && "text-gray-400 border-gray-300")}>Projects</h2>
                {PREVIEW_DATA.projects.map((p, i) => (
                    <div key={i} className={clsx("mb-3", cvData.projects.length === 0 && showExamples && "text-gray-400")}>
                        <div className="font-bold">• {p.name} {p.techStack && <span className="font-normal">({p.techStack})</span>}</div>
                        <div className="pl-4 text-[0.95em]">
                            {/* Simple line-by-line render for projects if needed, or keeping it strictly paragraph if no newlines */}
                            {p.description.includes('\n') ? (
                                p.description.split('\n').map((line, li) => {
                                    const isBullet = line.trim().match(/^[*•-]/);
                                    if (isBullet) return <li key={li} className="list-disc ml-5">{line.replace(/^[*•-]\s*/, '')}</li>
                                    return <div key={li}>{line}</div>
                                })
                            ) : p.description}
                        </div>
                    </div>
                ))}
            </div>
        );
        if (section === 'skills' && PREVIEW_DATA.skills.length > 0) return (
            <div className="mb-5">
                <h2 className={clsx("font-bold border-b border-black mb-2 uppercase text-[1.1em]", cvData.skills.length === 0 && showExamples && "text-gray-400 border-gray-300")}>Skills</h2>
                <div className={clsx(cvData.skills.length === 0 && showExamples && "text-gray-400")}>
                    {skillsFormat === 'comma'
                        ? PREVIEW_DATA.skills.join(', ')
                        : <ul className="list-disc pl-5 space-y-1">{PREVIEW_DATA.skills.filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}</ul>
                    }
                </div>
            </div>
        );
        if (section === 'languages' && PREVIEW_DATA.languages.length > 0) return (
            <div className="mb-5">
                <h2 className={clsx("font-bold border-b border-black mb-2 uppercase text-[1.1em]", cvData.languages.length === 0 && showExamples && "text-gray-400 border-gray-300")}>Language Skills</h2>
                <div className={clsx("text-center font-bold", cvData.languages.length === 0 && showExamples && "text-gray-400")}>{PREVIEW_DATA.languages.map(l => `${l.name}: ${l.proficiency}`).join("  -  ")}</div>
            </div>
        );
        return null;
    };

    return (
        <div className="h-full w-full overflow-hidden">
            <ResizableSplitter initialLeftWidth={40} minLeftWidth={30} maxLeftWidth={60}>
                {/* --- Left Column: Editor --- */}
                <div className="flex flex-col gap-4 overflow-y-auto pr-2 pb-10 scrollbar-thin h-full">

                    <div className="card space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                                <User className="h-4 w-4 text-primary" /> Profile
                            </h2>
                            <button onClick={handleImportProfile} className="btn-secondary text-xs py-1 px-3 h-8 gap-2">
                                <Download className="h-3 w-3" /> Import from Profile
                            </button>
                        </div>
                        <div className="grid gap-3">
                            <div className="grid gap-3">
                                <ClearableInput placeholder="Full Name" value={cvData.fullName} onChange={(v: string) => handleFieldChange('fullName', v)} onToggle={() => toggleFieldVisibility('fullName')} isHidden={!!hiddenFields['fullName']} className="input" />
                                <ClearableInput placeholder="Professional Headline" value={cvData.subtitle} onChange={(v: string) => handleFieldChange('subtitle', v)} onToggle={() => toggleFieldVisibility('subtitle')} isHidden={!!hiddenFields['subtitle']} className="input" />
                                <div className="grid grid-cols-2 gap-3">
                                    <ClearableInput placeholder="Email" value={cvData.email} onChange={(v: string) => handleFieldChange('email', v)} onToggle={() => toggleFieldVisibility('email')} isHidden={!!hiddenFields['email']} className="input" />
                                    <ClearableInput placeholder="Phone" value={cvData.phone} onChange={(v: string) => handleFieldChange('phone', v)} onToggle={() => toggleFieldVisibility('phone')} isHidden={!!hiddenFields['phone']} className="input" />
                                    <ClearableInput placeholder="Location" value={cvData.location} onChange={(v: string) => handleFieldChange('location', v)} onToggle={() => toggleFieldVisibility('location')} isHidden={!!hiddenFields['location']} className="input" />
                                    <ClearableInput placeholder="LinkedIn URL" value={cvData.linkedin} onChange={(v: string) => handleFieldChange('linkedin', v)} onToggle={() => toggleFieldVisibility('linkedin')} isHidden={!!hiddenFields['linkedin']} className="input" />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <ClearableInput icon={Github} placeholder="GitHub URL" value={cvData.github} onChange={(v: string) => handleFieldChange('github', v)} onToggle={() => toggleFieldVisibility('github')} isHidden={!!hiddenFields['github']} className="input" />
                                    <ClearableInput icon={LinkIcon} placeholder="Portfolio URL" value={cvData.portfolio} onChange={(v: string) => handleFieldChange('portfolio', v)} onToggle={() => toggleFieldVisibility('portfolio')} isHidden={!!hiddenFields['portfolio']} className="input" />
                                </div>
                                <ClearableInput isTextArea placeholder="Professional Summary" value={cvData.summary} onChange={(v: string) => handleFieldChange('summary', v)} className="input h-24 resize-none" />
                            </div>
                        </div>
                    </div>

                    {/* File Upload Dropzone */}
                    <div {...getRootProps()} className={clsx(
                        "border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all",
                        isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-secondary/50"
                    )}>
                        <input {...getInputProps()} />
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Upload className="h-8 w-8 text-muted-foreground/50" />
                            <p className="text-sm font-medium">Auto-fill from existing CV</p>
                            <p className="text-xs opacity-70">Drop PDF, DOCX, or TXT</p>
                        </div>
                    </div>

                    {/* Section Visibility & Ordering */}
                    <div className="card p-3">
                        <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Section Layout</h3>
                        <div className="space-y-1">
                            {sectionOrder.map((section, idx) => (
                                <div key={section} className="flex items-center justify-between p-2 bg-secondary/10 rounded border border-transparent hover:border-border group">
                                    <span className="text-sm font-medium capitalize">{section}</span>
                                    <div className="flex gap-1 opacity-50 group-hover:opacity-100">
                                        <button onClick={() => moveSection(idx, 'up')} disabled={idx === 0} className="p-1 hover:bg-secondary rounded disabled:opacity-20"><ArrowUp className="w-3 h-3" /></button>
                                        <button onClick={() => moveSection(idx, 'down')} disabled={idx === sectionOrder.length - 1} className="p-1 hover:bg-secondary rounded disabled:opacity-20"><ArrowDown className="w-3 h-3" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Experience */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                                <BriefcaseIcon className="h-4 w-4 text-accent-pink" /> Experience
                            </h2>
                            <button onClick={() => addItem('experience', { role: '', company: '', bullets: [''] })} className="btn-primary p-1.5 rounded-full"><Plus className="h-4 w-4" /></button>
                        </div>
                        <div className="space-y-4">
                            {cvData.experience.map(exp => (
                                <div key={exp.id} className="p-3 rounded-lg bg-secondary/20 border border-border relative group">
                                    <button onClick={() => removeItem('experience', exp.id)} className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-4 w-4" /></button>
                                    <div className="grid gap-2">
                                        <div className="grid grid-cols-2 gap-2">
                                            <input placeholder="Role" value={exp.role} onChange={e => updateItem('experience', exp.id, 'role', e.target.value)} className="input text-sm py-1.5" />
                                            <input placeholder="Company" value={exp.company} onChange={e => updateItem('experience', exp.id, 'company', e.target.value)} className="input text-sm py-1.5" />
                                            <input placeholder="Dates" value={exp.dates} onChange={e => updateItem('experience', exp.id, 'dates', e.target.value)} className="input text-sm py-1.5" />
                                            <input placeholder="Location" value={exp.location} onChange={e => updateItem('experience', exp.id, 'location', e.target.value)} className="input text-sm py-1.5" />
                                        </div>
                                        <textarea placeholder="Bullets (one per line)" value={exp.bullets.join('\n')} onChange={e => updateItem('experience', exp.id, 'bullets', e.target.value.split('\n'))} className="input text-sm h-16 resize-none font-mono" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Projects */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2 text-accent-cyan">
                                <FolderGit2 className="h-4 w-4" /> Projects
                            </h2>
                            <button onClick={() => addItem('projects', { name: '', techStack: '', description: '' })} className="btn-primary p-1.5 rounded-full"><Plus className="h-4 w-4" /></button>
                        </div>
                        <div className="space-y-4">
                            {cvData.projects.map(proj => (
                                <div key={proj.id} className="p-3 rounded-lg bg-secondary/20 border border-border relative group">
                                    <button onClick={() => removeItem('projects', proj.id)} className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-4 w-4" /></button>
                                    <div className="grid gap-2">
                                        <div className="grid grid-cols-2 gap-2">
                                            <input placeholder="Project Name" value={proj.name} onChange={e => updateItem('projects', proj.id, 'name', e.target.value)} className="input text-sm py-1.5" />
                                            <input placeholder="Tech Stack" value={proj.techStack} onChange={e => updateItem('projects', proj.id, 'techStack', e.target.value)} className="input text-sm py-1.5" />
                                        </div>
                                        <textarea placeholder="Description" value={proj.description} onChange={e => updateItem('projects', proj.id, 'description', e.target.value)} className="input text-sm h-16 resize-none" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2 text-accent-amber">
                                <GraduationCap className="h-4 w-4" /> Education
                            </h2>
                            <button onClick={() => addItem('education', { degree: '', university: '', year: '' })} className="btn-primary p-1.5 rounded-full"><Plus className="h-4 w-4" /></button>
                        </div>
                        <div className="space-y-4">
                            {cvData.education.map(edu => (
                                <div key={edu.id} className="p-3 rounded-lg bg-secondary/20 border border-border relative group">
                                    <button onClick={() => removeItem('education', edu.id)} className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-4 w-4" /></button>
                                    <div className="grid gap-2">
                                        <input placeholder="Degree" value={edu.degree} onChange={e => updateItem('education', edu.id, 'degree', e.target.value)} className="input text-sm py-1.5" />
                                        <input placeholder="University" value={edu.university} onChange={e => updateItem('education', edu.id, 'university', e.target.value)} className="input text-sm py-1.5" />
                                        <div className="grid grid-cols-2 gap-2">
                                            <input placeholder="Location" value={edu.location} onChange={e => updateItem('education', edu.id, 'location', e.target.value)} className="input text-sm py-1.5" />
                                            <input placeholder="Year" value={edu.year} onChange={e => updateItem('education', edu.id, 'year', e.target.value)} className="input text-sm py-1.5" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2 text-accent-emerald">
                                <Code className="h-4 w-4" /> Skills
                            </h2>
                            <div className="flex bg-secondary/20 rounded-lg p-1">
                                <button onClick={() => setSkillsFormat('comma')} className={clsx("p-1.5 rounded", skillsFormat === 'comma' ? "bg-primary text-white" : "text-muted-foreground")} title="Comma Separated"><AlignLeft className="w-3 h-3" /></button>
                                <button onClick={() => setSkillsFormat('list')} className={clsx("p-1.5 rounded", skillsFormat === 'list' ? "bg-primary text-white" : "text-muted-foreground")} title="Pro List"><List className="w-3 h-3" /></button>
                            </div>
                        </div>
                        <textarea placeholder="Enter skills separated by commas..." value={cvData.skills.join(', ')} onChange={e => setCvData({ ...cvData, skills: e.target.value.split(',').map(s => s.trim()) })} className="input resize-none h-40 text-sm" />
                        <p className="text-xs text-muted-foreground mt-2">Enter items like "Technical: Python, Java" to group them.</p>
                    </div>

                    {/* Languages */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2 text-accent-purple">
                                <Languages className="h-4 w-4" /> Languages
                            </h2>
                            <button onClick={() => addItem('languages', { name: '', proficiency: '' })} className="btn-primary p-1.5 rounded-full"><Plus className="h-4 w-4" /></button>
                        </div>
                        <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                            {cvData.languages.map(lang => (
                                <div key={lang.id} className="flex items-center gap-2 relative group p-2 bg-secondary/10 rounded-lg">
                                    <select value={lang.name} onChange={e => updateItem('languages', lang.id, 'name', e.target.value)} className="input text-sm py-1.5 flex-1 appearance-none bg-onyx-800">
                                        <option value="" disabled>Select Language</option>
                                        {LANGUAGE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                    <select value={lang.proficiency} onChange={e => updateItem('languages', lang.id, 'proficiency', e.target.value)} className="input text-sm py-1.5 w-32 appearance-none bg-onyx-800">
                                        <option value="" disabled>Level</option>
                                        {PROFICIENCY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                    <button onClick={() => removeItem('languages', lang.id)} className="p-1.5 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"><Trash2 className="h-4 w-4" /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- Right Column: Preview --- */}
                <div className="flex flex-col h-full bg-secondary/10 rounded-xl overflow-hidden border border-border">
                    <div className="p-4 border-b border-border flex justify-between items-center bg-card shrink-0">
                        <h3 className="font-bold text-foreground">Live Preview</h3>
                        <div className="flex gap-2 items-center">
                            {/* Font Selector */}
                            <select value={selectedFont} onChange={(e) => setSelectedFont(e.target.value)} className="bg-secondary text-xs rounded border border-border px-2 py-1.5 w-32 outline-none">
                                {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                            </select>

                            <div className="flex items-center gap-2 bg-secondary/30 p-1.5 rounded-lg mr-2">
                                <Type className="h-3 w-3 text-muted-foreground" />
                                <input type="range" min="8" max="14" step="0.5" value={fontSize} onChange={(e) => setFontSize(parseFloat(e.target.value))} className="w-20 h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer" />
                            </div>
                            <button onClick={() => setShowExamples(!showExamples)} className={clsx("btn text-xs gap-2 border transition-all py-1.5 h-8", showExamples ? "bg-secondary text-secondary-foreground border-border" : "bg-transparent text-muted-foreground border-transparent hover:bg-secondary/50")}>
                                {showExamples ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                            </button>
                            <button onClick={generatePDF} className="btn-primary gap-2 text-xs py-1.5 h-8">
                                <Download className="h-3 w-3" /> PDF
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-zinc-100 dark:bg-zinc-900 scrollbar-thin">
                        <div className={clsx("bg-white text-black min-h-[842px] w-full max-w-[595px] mx-auto p-[40px] shadow-xl leading-relaxed origin-top transition-transform", selectedFont === 'courier' && "font-mono", selectedFont === 'times' && "font-serif", selectedFont === 'helvetica' && "font-sans")} style={{ fontSize: `${fontSize}pt` }}>
                            {/* Header (Static position, always top) */}
                            <div className="text-center mb-4">
                                <h1 className="font-bold uppercase mb-1" style={{ fontSize: '2.2em' }}><TextRenderer value={PREVIEW_DATA.fullName} isPlaceholder={!cvData.fullName && showExamples} /></h1>
                                <p className="font-bold mb-2" style={{ fontSize: '1em' }}><TextRenderer value={PREVIEW_DATA.subtitle} isPlaceholder={!cvData.subtitle && showExamples} /></p>
                                <div className="text-[0.9em] space-y-1">
                                    <p>
                                        {[
                                            PREVIEW_DATA.email && <span key="e" className={clsx(!cvData.email && showExamples && "text-gray-400")}>{`Email: ${PREVIEW_DATA.email}`}</span>,
                                            PREVIEW_DATA.phone && <span key="p" className={clsx(!cvData.phone && showExamples && "text-gray-400")}>{`Tel: ${PREVIEW_DATA.phone}`}</span>,
                                            PREVIEW_DATA.location && <span key="lo" className={clsx(!cvData.location && showExamples && "text-gray-400")}>{PREVIEW_DATA.location}</span>
                                        ].filter(Boolean).map((item, index, arr) => (
                                            <span key={index}>
                                                {item}
                                                {index < arr.length - 1 && " | "}
                                            </span>
                                        ))}
                                    </p>
                                    <p>
                                        {[
                                            PREVIEW_DATA.linkedin && <span key="l" className={clsx(!cvData.linkedin && showExamples && "text-gray-400")}>{`LinkedIn: ${PREVIEW_DATA.linkedin.replace(/^https?:\/\//, '')}`}</span>,
                                            PREVIEW_DATA.github && <span key="g" className={clsx(!cvData.github && showExamples && "text-gray-400")}>{`GitHub: ${PREVIEW_DATA.github.replace(/^https?:\/\//, '')}`}</span>,
                                            PREVIEW_DATA.portfolio && <span key="pf" className={clsx(!cvData.portfolio && showExamples && "text-gray-400")}>{`Portfolio: ${PREVIEW_DATA.portfolio.replace(/^https?:\/\//, '')}`}</span>
                                        ].filter(Boolean).map((item, index, arr) => (
                                            <span key={index}>
                                                {item}
                                                {index < arr.length - 1 && " | "}
                                            </span>
                                        ))}
                                    </p>
                                </div>
                            </div>

                            {/* Render Ordered Sections */}
                            {sectionOrder.map(section => (
                                <SectionRenderer key={section} section={section} />
                            ))}

                        </div>
                    </div>
                </div>
            </ResizableSplitter>
        </div>
    );
};

interface Experience { id: string; role: string; company: string; location: string; dates: string; bullets: string[]; }
interface Education { id: string; degree: string; university: string; location: string; year: string; }
interface Project { id: string; name: string; techStack: string; description: string; link?: string; }
interface Language { id: string; name: string; proficiency: string; }
interface CVData { fullName: string; subtitle: string; email: string; phone: string; location: string; linkedin: string; github: string; portfolio: string; summary: string; experience: Experience[]; education: Education[]; projects: Project[]; skills: string[]; languages: Language[]; certifications: string[]; }


// --- Helper Components for Other Tools (Placeholders) ---
const ToolPlaceholder = ({ title, icon: Icon, description }: { title: string, icon: any, description: string }) => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 opacity-70">
        <div className="w-16 h-16 rounded-full bg-secondary/30 flex items-center justify-center mb-4">
            <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-muted-foreground max-w-sm">{description}</p>
        <button className="btn-secondary mt-6 cursor-not-allowed opacity-50">Coming Soon</button>
    </div>
);


export default function BuilderPage() {
    const [selectedTool, setSelectedTool] = useState('cv');

    return (
        <div className="max-w-[1800px] mx-auto h-[calc(100vh-80px)] flex flex-col">
            <div className="flex items-center gap-2 mb-4 px-4 md:px-0">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-muted-foreground">
                    Creator Studio
                </h1>
            </div>

            <div className="flex flex-1 overflow-hidden border border-border rounded-xl bg-card">
                {/* --- Tools Menu (Sidebar) --- */}
                <div className="w-16 md:w-64 border-r border-border bg-secondary/10 flex flex-col shrink-0">
                    <div className="p-4 border-b border-border">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:block">Tools</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-1">
                        {TOOLS.map(tool => (
                            <button
                                key={tool.id}
                                onClick={() => setSelectedTool(tool.id)}
                                className={clsx(
                                    "w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left group",
                                    selectedTool === tool.id
                                        ? "bg-primary/10 text-primary border border-primary/20"
                                        : "hover:bg-secondary text-muted-foreground hover:text-foreground border border-transparent"
                                )}
                            >
                                <tool.icon className={clsx("h-5 w-5 shrink-0", selectedTool === tool.id ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                                <div className="hidden md:block">
                                    <div className="font-medium text-sm">{tool.name}</div>
                                    <div className="text-xs text-muted-foreground/70">{tool.description}</div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- Main Content Area --- */}
                <div className="flex-1 overflow-hidden bg-background relative">
                    <div className="absolute inset-0 p-1">
                        {selectedTool === 'cv' && <CVBuilder />}
                        {selectedTool === 'cover-letter' && <CoverLetterBuilder />}
                        {selectedTool === 'exam' && <ExamGenerator />}
                        {selectedTool === 'flashcards' && <FlashcardCreator />}
                    </div>
                </div>
            </div>
        </div>
    );
}
