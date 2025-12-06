
import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set worker for PDF.js - specific to Next.js/React environment
if (typeof window !== 'undefined' && 'Worker' in window) {
    // Use local worker for reliability
    pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
}

export interface ParsedCVData {
    fullName?: string;
    subtitle?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
    summary?: string;
    skills?: string[];
    experience?: any[];
    education?: any[];
    projects?: any[];
    languages?: any[];
    certifications?: string[];
}

export const readFileContent = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        if (file.type === 'application/pdf') {
            reader.onload = async (e) => {
                try {
                    const typedarray = new Uint8Array(e.target?.result as ArrayBuffer);
                    const pdf = await pdfjsLib.getDocument(typedarray).promise;
                    let fullText = '';

                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const textContent = await page.getTextContent();

                        let lastY, text = '';
                        // Sort items by Y (descending) then X (ascending) to ensure reading order
                        // Note: PDF text extraction can be messy. We heavily rely on item.transform[5] (Y pos).

                        for (const item of textContent.items as any[]) {
                            // Check if Y position has changed significantly (e.g. > 5 units)
                            if (lastY !== undefined && Math.abs(item.transform[5] - lastY) > 5) {
                                if (!text.endsWith('\n')) text += '\n';
                            }
                            text += item.str + ' ';
                            lastY = item.transform[5];
                        }
                        fullText += text + '\n';
                    }
                    resolve(fullText);
                } catch (err) {
                    console.error('PDF Parse Error:', err);
                    reject(err);
                }
            };
            reader.readAsArrayBuffer(file);
        } else if (file.type.includes('wordprocessingml') || file.name.endsWith('.docx')) {
            reader.onload = async (e) => {
                try {
                    const arrayBuffer = e.target?.result as ArrayBuffer;
                    const result = await mammoth.extractRawText({ arrayBuffer });
                    resolve(result.value);
                } catch (err) {
                    console.error('DOCX Parse Error:', err);
                    reject(err);
                }
            };
            reader.readAsArrayBuffer(file);
        } else {
            // Text file or fallback
            reader.onload = (e) => resolve(e.target?.result as string || '');
            reader.readAsText(file);
        }
    });
};

export const parseCVText = (text: string): ParsedCVData => {
    // 1. Clean up
    const cleanText = text
        .replace(/\r\n/g, '\n')
        .replace(/\t/g, ' ')
        .replace(/  +/g, ' '); // collapse spaces

    const lines = cleanText.split('\n').map(l => l.trim()).filter(l => l.length > 1);

    const data: ParsedCVData = {
        fullName: '', subtitle: '', email: '', phone: '', location: '', linkedin: '', github: '', portfolio: '', summary: '', experience: [], education: [], projects: [], skills: [],
    };

    // Helper to find section index (fuzzy match)
    const findSectionStart = (keywords: string[]) => {
        return lines.findIndex(line => {
            const up = line.toUpperCase().replace(/[^A-Z]/g, ''); // strict check
            return keywords.some(k => up === k || up.startsWith(k));
        });
    };

    // Detect Sections
    const eduIdx = findSectionStart(['EDUCATION', 'QUALIFICATIONS']);
    const expIdx = findSectionStart(['EXPERIENCE', 'WORKHISTORY', 'EMPLOYMENT']);
    const skillsIdx = findSectionStart(['SKILLS', 'TECHNICALSKILLS', 'CORECOMPETENCIES']);
    const projIdx = findSectionStart(['PROJECTS', 'KEYPROJECTS']);
    const langIdx = findSectionStart(['LANGUAGES']);
    const summaryIdx = findSectionStart(['SUMMARY', 'PROFILE', 'ABOUTME', 'PROFESSIONALSUMMARY']);

    // Sort valid indices
    const indices = [
        { name: 'education', idx: eduIdx },
        { name: 'experience', idx: expIdx },
        { name: 'skills', idx: skillsIdx },
        { name: 'projects', idx: projIdx },
        { name: 'languages', idx: langIdx },
        { name: 'summary', idx: summaryIdx }
    ].filter(x => x.idx !== -1).sort((a, b) => a.idx - b.idx);

    // Extract Basic Info (0 to first section)
    const firstSectionIdx = indices.length > 0 ? indices[0].idx : Math.min(lines.length, 15); // Cap header check
    const headerLines = lines.slice(0, firstSectionIdx);

    if (headerLines.length > 0) {
        // Name: Assume first line that is mostly letters, no @, no numbers
        const nameLine = headerLines.find(l => !l.includes('@') && !l.match(/\d/) && l.length < 50 && l.match(/[a-zA-Z]/));
        if (nameLine) data.fullName = nameLine.replace(/\b(Curriculum Vitae|CV|Resume)\b/gi, '').trim();

        headerLines.forEach(line => {
            if (line === data.fullName) return;

            // Email
            const emailMatch = line.match(/[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}/);
            if (emailMatch) data.email = emailMatch[0];

            // Phone
            const phoneMatch = line.match(/(\+\d{1,3}|00\d{1,3})?[-.\s]?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/);
            if (phoneMatch && line.replace(/[^0-9]/g, '').length > 6) data.phone = phoneMatch[0].trim();

            // Links
            if (line.toLowerCase().includes('linkedin')) data.linkedin = line.replace(/.*linkedin\.com/, 'linkedin.com').trim();
            if (line.toLowerCase().includes('github')) data.github = line.replace(/.*github\.com/, 'github.com').trim();
            if (line.match(/(www\.|https?:\/\/)/) && !line.includes('linkedin') && !line.includes('github')) data.portfolio = line;

            // Subtitle
            if (!data.subtitle && line.length < 50 && !line.includes('@') && !line.match(/\d/) && !line.match(/https?:/)) {
                if (!line.match(/^(Address|Location|Tel|Email|Phone|Mobile):/i)) data.subtitle = line;
            }
            // Location (Header)
            if (!data.location && line.match(/([A-Z][a-z]+,?\s?)+/)) {
                if (!line.includes('@') && !line.includes('www') && line !== data.fullName && line !== data.subtitle) {
                    if (['St', 'Street', 'Ave', 'Road', 'Tunisia', 'France', 'USA', 'Germany', 'UK', 'Canada'].some(c => line.includes(c))) data.location = line;
                }
            }
        });
    }

    // Helper: Destructive Extraction for mixed lines
    const extractInfo = (line: string) => {
        let text = line;
        let date = '';
        let loc = '';

        // Extract Date
        // Matches: "Jan 2020 - Dec 2021", "2020 - 2021", "Jan 2020", "2020"
        const dateRegex = /((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s?\d{4}|(19|20)\d{2})\s*[-–to]\s*((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s?\d{4}|(19|20)\d{2}|Present|Current|Now)/i;
        const singleDateRegex = /((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s?\d{4}|(19|20)\d{2})/i;

        let m = text.match(dateRegex);
        if (m) {
            date = m[0];
            text = text.replace(m[0], '').trim();
        } else {
            m = text.match(singleDateRegex);
            if (m) {
                date = m[0];
                text = text.replace(m[0], '').trim();
            }
        }

        // Extract Location (City, Country pattern)
        // Must match "Word, Word" or similar. 
        const locRegex = /([A-Z][a-zA-Z\.\-]+\s*,\s*[A-Z][a-zA-Z\s]+)/;
        m = text.match(locRegex);
        if (m && m[0].length < 40) {
            loc = m[0];
            text = text.replace(m[0], '').trim();
        }

        // Clean up text
        text = text.replace(/^[-–,\|\s]+|[-–,\|\s]+$/g, '').trim();

        return { text, date, loc };
    };

    const getSectionLines = (name: string) => {
        const item = indices.find(x => x.name === name);
        if (!item) return [];
        const currentIdx = indices.indexOf(item);
        const nextItem = indices[currentIdx + 1];
        const endIdx = nextItem ? nextItem.idx : lines.length;
        return lines.slice(item.idx + 1, endIdx);
    };

    // --- Experience ---
    const expLines = getSectionLines('experience');
    if (expLines.length > 0) {
        let currentExp: any = { role: '', company: '', dates: '', location: '', bullets: [] };

        expLines.forEach(line => {
            const { text, date, loc } = extractInfo(line);

            // Heuristic: Header line vs Bullet point
            // If it has a date, or is short and doesn't start with bullet, it's a header line.
            // If it starts with bullet or is long sentence, it's description.
            const isBullet = line.trim().match(/^[•\-\*]/) || (text.length > 70 && !date);

            if (!isBullet) {
                // Check if this line signals a NEW job
                // Heuristic: If we already have a role/company AND we see a NEW date, it's definitely a new job.
                if (currentExp.dates && date && date !== currentExp.dates) {
                    if (data.experience) data.experience.push({ ...currentExp, id: Date.now().toString() + Math.random() });
                    currentExp = { role: '', company: '', dates: '', location: '', bullets: [] };
                }

                if (date) currentExp.dates = date;
                if (loc) currentExp.location = loc;

                if (text) {
                    // Try to split Role vs Company
                    // Pattern: "Role at Company" or "Company - Role" or "Role - Company"
                    // If no clear split, assume first non-empty text line is Role, next is Company? 
                    // Or if we already have Role, this is Company.

                    if (text.includes(' at ')) {
                        const parts = text.split(' at ');
                        currentExp.role = parts[0].trim();
                        currentExp.company = parts[1].trim();
                    } else if (text.includes(' - ')) {
                        const parts = text.split(' - ');
                        // Heuristic: "Tissus Majdoub - Salesman" vs "Salesman - Tissus Majdoub"
                        // Usually Role is first... but ambiguous. Let's guess Role first.
                        currentExp.role = parts[0].trim();
                        currentExp.company = parts[1].trim();
                    } else if (!currentExp.role) {
                        currentExp.role = text;
                    } else if (!currentExp.company) {
                        currentExp.company = text;
                    }
                }
            } else {
                currentExp.bullets.push(line);
            }
        });
        if (currentExp.role || currentExp.company) if (data.experience) data.experience.push({ ...currentExp, id: Date.now().toString() });
    }

    // --- Education ---
    const eduLines = getSectionLines('education');
    if (eduLines.length > 0) {
        let currentEdu: any = { degree: '', university: '', year: '', location: '' };

        eduLines.forEach(line => {
            if (line.toUpperCase() === 'EDUCATION') return;
            const { text, date, loc } = extractInfo(line);

            const isBullet = line.trim().match(/^[•\-\*]/);

            if (!isBullet) {
                if (currentEdu.year && date && date !== currentEdu.year) {
                    if (data.education) data.education.push({ ...currentEdu, id: Date.now().toString() + Math.random() });
                    currentEdu = { degree: '', university: '', year: '', location: '' };
                }
                if (date) currentEdu.year = date;
                if (loc) currentEdu.location = loc;

                if (text) {
                    if (!currentEdu.degree) currentEdu.degree = text;
                    else if (!currentEdu.university) currentEdu.university = text;
                }
            } else {
                if (!currentEdu.university) currentEdu.university = line;
            }
        });
        if (currentEdu.degree || currentEdu.university) if (data.education) data.education.push({ ...currentEdu, id: Date.now().toString() });
    }

    // --- Skills ---
    const skillsLines = getSectionLines('skills');
    if (skillsLines.length > 0) {
        // Clean each line first to remove bullets like "• Excel"
        const cleanLines = skillsLines.map(l => l.replace(/^[\s•\-\*]+|[\s•\-\*]+$/g, '').trim()).filter(l => l);

        // Check if it's a comma-separated list spread across lines
        // or a list of items.
        const fullText = cleanLines.join(', '); // Join with comma to be safe

        // If the text contains commas, split by comma to get individual items
        if (fullText.includes(',')) {
            data.skills = fullText.split(',').map(s => s.trim().replace(/^[\s•\-\*]+/, '')).filter(s => s.length > 1);
        } else {
            // No commas? Then the cleaned lines are the skills
            data.skills = cleanLines;
        }
    }

    const projLines = getSectionLines('projects');
    if (projLines.length > 0) {
        let currentProj: any = { name: '', techStack: '', description: '' };
        projLines.forEach(line => {
            if (line.length < 60 && !currentProj.name) {
                if (currentProj.name) {
                    if (data.projects) data.projects.push({ ...currentProj, id: Date.now().toString() + Math.random() });
                    currentProj = { name: '', techStack: '', description: '' };
                }
                currentProj.name = line;
            } else {
                currentProj.description += (currentProj.description ? '\n' : '') + line;
            }
        });
        if (currentProj.name) if (data.projects) data.projects.push({ ...currentProj, id: Date.now().toString() });
    }

    const sumLines = getSectionLines('summary');
    if (sumLines) data.summary = sumLines.join(' ');

    return data;
};
