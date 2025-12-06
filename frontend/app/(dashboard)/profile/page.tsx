'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Save, Download, Globe, User, Calendar, Flag, Github, Linkedin, Facebook, Instagram, Smartphone, Twitter, MapPin, Users } from 'lucide-react';
import { COUNTRIES } from '../../../../shared/constants/countries';

// Components
// Components
import ProfileHeader from './components/ProfileHeader';
import ExperienceSection, { Experience } from './components/ExperienceSection';
import EducationSection, { Education } from './components/EducationSection';
import ProjectsSection, { Project } from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import CustomDatePicker from './components/CustomDatePicker';
import CustomSelect from './components/CustomSelect';

const INITIAL_PROFILE = {
    name: 'Demo Student',
    email: 'demo@onyx-ai.com',
    phone: '+1 234 567 8900',
    location: 'San Francisco, CA',
    university: 'MIT',
    major: 'Computer Science',
    year: 'Senior',
    website: 'demostudent.dev',
    nationality: 'United States',
    dob: '1998-05-15',
    gender: 'Prefer not to say',
    github: 'github.com/demostudent',
    linkedin: 'linkedin.com/in/demostudent',
    twitter: '@demostudent',
    facebook: 'facebook.com/demostudent',
    instagram: '@demostudent',
    whatsapp: '+1234567890',
    bio: 'Passionate about AI and machine learning. Currently working on my thesis about neural networks.',
};

const INITIAL_EXPERIENCE: Experience[] = [
    { id: 1, title: 'AI Research Intern', company: 'DeepMind', startDate: '2023-06-01', endDate: '2023-09-01', current: false, description: 'Worked on reinforcement learning models for game agents. Optimized training pipelines by 40%.' },
    { id: 2, title: 'Frontend Developer', company: 'UniTech Startups', startDate: '2021-01-01', endDate: '2022-12-31', current: false, description: 'Built the core dashboard using React and Tailwind. Managed state with Redux.' }
];

const INITIAL_EDUCATION: Education[] = [
    { id: 1, school: 'Massachusetts Institute of Technology', degree: 'B.S.', major: 'Computer Science', year: '2024', gpa: '3.9' },
    { id: 2, school: 'Bronx Science High School', degree: 'High School Diploma', major: 'N/A', year: '2020', gpa: '4.0' }
];

const INITIAL_PROJECTS: Project[] = [
    {
        id: 1,
        title: 'Neural Style Transfer',
        tags: ['Python', 'PyTorch', 'CV'],
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2665&auto=format&fit=crop',
        description: 'An implementation of artistic style transfer using CNNs.',
        link: '#'
    },
    {
        id: 2,
        title: 'Onyx Study Companion',
        tags: ['React', 'OpenAI API', 'Node'],
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2667&auto=format&fit=crop',
        description: 'AI-powered study assistant that generates quizzes from notes.',
        link: 'https://onyx-ai.com'
    }
];

const INITIAL_SKILLS = ['React', 'TypeScript', 'Node.js', 'Python', 'PyTorch', 'TensorFlow', 'PostgreSQL', 'Docker', 'AWS'];

export default function ProfilePage() {
    const [profile, setProfile] = useState(INITIAL_PROFILE);
    const [experience, setExperience] = useState<Experience[]>(INITIAL_EXPERIENCE);
    const [education, setEducation] = useState<Education[]>(INITIAL_EDUCATION);
    const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
    const [skills, setSkills] = useState(INITIAL_SKILLS);

    const [isLoading, setIsLoading] = useState(false);

    // Persistence: Load from localStorage on mount
    useEffect(() => {
        const savedData = localStorage.getItem('onyx_profile_data');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                if (parsed.profile) setProfile(parsed.profile);
                if (parsed.experience) setExperience(parsed.experience);
                if (parsed.education) setEducation(parsed.education);
                if (parsed.projects) setProjects(parsed.projects);
                if (parsed.skills) setSkills(parsed.skills);
            } catch (error) {
                console.error('Failed to load profile data:', error);
            }
        }
    }, []);

    const handleSave = async () => {
        setIsLoading(true);
        try {
            // Save to localStorage
            const dataToSave = { profile, experience, education, projects, skills };
            localStorage.setItem('onyx_profile_data', JSON.stringify(dataToSave));

            // Simulate network delay for UX
            await new Promise((resolve) => setTimeout(resolve, 500));
            toast.success('Profile updated successfully!');
        } catch (error) {
            console.error('Save failed:', error);
            toast.error('Failed to save profile.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleExport = () => {
        const data = { profile, experience, education, projects, skills };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `portfolio-${profile.name.replace(' ', '-').toLowerCase()}.json`;
        a.click();
        toast.success('Portfolio exported as JSON');
    };

    return (
        <div className="pb-20 max-w-7xl mx-auto px-4 md:px-8">

            <ProfileHeader profile={profile} setProfile={setProfile} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column (Sidebar: About, Personal, Social, Skills) */}
                <div className="space-y-8">



                    {/* Personal Details Card */}
                    <div className="card space-y-5">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <User className="w-5 h-5 text-indigo-400" /> Personal Details
                        </h3>

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Nationality</label>
                                <div className="relative group">
                                    <Flag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-indigo-400 transition-colors" />
                                    <select
                                        className="input pl-10 w-full appearance-none bg-secondary/20 hover:bg-secondary/30 transition-colors"
                                        value={profile.nationality}
                                        onChange={(e) => setProfile({ ...profile, nationality: e.target.value })}
                                    >
                                        <option value="">Select Country...</option>
                                        {COUNTRIES.map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <CustomDatePicker
                                    label="Date of Birth"
                                    value={profile.dob}
                                    onChange={(date) => setProfile({ ...profile, dob: date })}
                                    placeholder="Select Birth Date"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Gender</label>
                                <CustomSelect
                                    icon={<Users className="w-4 h-4" />}
                                    value={profile.gender}
                                    onChange={(val) => setProfile({ ...profile, gender: val })}
                                    options={['Male', 'Female', 'Non-binary', 'Prefer not to say']}
                                    placeholder="Select Gender"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase text-muted-foreground ml-1">Location</label>
                                <div className="relative group">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-indigo-400 transition-colors" />
                                    <input
                                        className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 transition-colors"
                                        value={profile.location}
                                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Card */}
                    <div className="card space-y-5">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Globe className="w-5 h-5 text-blue-400" /> Social Media
                        </h3>
                        <div className="space-y-3">
                            <div className="relative group">
                                <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-white transition-colors" />
                                <input
                                    className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 text-sm"
                                    placeholder="GitHub Username"
                                    value={profile.github}
                                    onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                                />
                            </div>
                            <div className="relative group">
                                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 text-sm"
                                    placeholder="LinkedIn Username"
                                    value={profile.linkedin}
                                    onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                                />
                            </div>
                            <div className="relative group">
                                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-sky-500 transition-colors" />
                                <input
                                    className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 text-sm"
                                    placeholder="Twitter Handle"
                                    value={profile.twitter}
                                    onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                                />
                            </div>
                            <div className="relative group">
                                <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 text-sm"
                                    placeholder="Facebook URL"
                                    value={profile.facebook || ''}
                                    onChange={(e) => setProfile({ ...profile, facebook: e.target.value })}
                                />
                            </div>
                            <div className="relative group">
                                <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-pink-500 transition-colors" />
                                <input
                                    className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 text-sm"
                                    placeholder="Instagram Handle"
                                    value={profile.instagram || ''}
                                    onChange={(e) => setProfile({ ...profile, instagram: e.target.value })}
                                />
                            </div>
                            <div className="relative group">
                                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-green-500 transition-colors" />
                                <input
                                    className="input pl-10 w-full bg-secondary/20 hover:bg-secondary/30 text-sm"
                                    placeholder="WhatsApp Number"
                                    value={profile.whatsapp || ''}
                                    onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <SkillsSection skills={skills} setSkills={setSkills} />
                </div>

                {/* Right Column (Experience & Education & Projects) */}
                <div className="lg:col-span-2 space-y-8">

                    {/* About Me Card (Moved Here) */}
                    <div className="card bg-gradient-to-br from-secondary/20 to-secondary/5 border-primary/10">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <User className="w-5 h-5 text-primary" /> About Me
                        </h3>
                        <textarea
                            value={profile.bio}
                            onChange={(e) => {
                                setProfile({ ...profile, bio: e.target.value });
                                e.target.style.height = 'auto';
                                e.target.style.height = e.target.scrollHeight + 'px';
                            }}
                            rows={3}
                            className="input w-full resize-none bg-secondary/30 focus:bg-secondary/50 border-border/50 focus:border-primary/50 transition-all font-medium text-muted-foreground leading-relaxed overflow-hidden"
                            placeholder="Tell us about your professional background, goals, and interests..."
                            style={{ minHeight: '100px' }}
                        />
                        <div className="flex justify-end gap-2 mt-4">
                            <button onClick={handleExport} className="btn-secondary flex items-center justify-center gap-2">
                                <Download className="w-4 h-4" /> Export JSON
                            </button>
                            <button onClick={handleSave} disabled={isLoading} className="btn-primary flex items-center justify-center gap-2">
                                <Save className="w-4 h-4" /> Save Attributes
                            </button>
                        </div>
                    </div>

                    <ExperienceSection experience={experience} setExperience={setExperience} />
                    <EducationSection education={education} setEducation={setEducation} />
                    <ProjectsSection projects={projects} setProjects={setProjects} />
                </div>
            </div>
        </div>
    );
}
