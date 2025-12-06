import { Cpu, Plus, X, Search } from 'lucide-react';
import { useState } from 'react';
import { TECH_SKILLS } from '../../../../../shared/constants/skills';

interface SkillsSectionProps {
    skills: string[];
    setSkills: (s: string[]) => void;
}

export default function SkillsSection({ skills, setSkills }: SkillsSectionProps) {
    const [input, setInput] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const suggestions = TECH_SKILLS.filter(s =>
        s.toLowerCase().includes(input.toLowerCase()) && !skills.includes(s)
    ).slice(0, 5);

    const addSkill = (skill: string) => {
        if (!skills.includes(skill)) {
            setSkills([...skills, skill]);
        }
        setInput('');
        setShowSuggestions(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && input.trim()) {
            e.preventDefault();
            addSkill(input.trim());
        }
    };

    const handleRemove = (skill: string) => {
        setSkills(skills.filter(s => s !== skill));
    };

    return (
        <div className="card">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
                <Cpu className="w-5 h-5 text-emerald-400" /> Skills & Tech
            </h3>

            <div className="space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        placeholder="Search skills (e.g. React, Python)..."
                        className="input pl-10 w-full"
                        value={input}
                        onChange={e => {
                            setInput(e.target.value);
                            setShowSuggestions(true);
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        onKeyDown={handleKeyDown}
                    />

                    {/* Suggestions Dropdown */}
                    {showSuggestions && input && suggestions.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-xl z-20 overflow-hidden">
                            {suggestions.map(suggestion => (
                                <button
                                    key={suggestion}
                                    className="w-full text-left px-4 py-2 hover:bg-secondary/50 text-sm transition-colors flex items-center justify-between group"
                                    onClick={() => addSkill(suggestion)}
                                >
                                    {suggestion}
                                    <Plus className="w-3 h-3 opacity-0 group-hover:opacity-100 text-primary" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap gap-2">
                    {skills.map(skill => (
                        <div key={skill} className="group flex items-center gap-1 pl-3 pr-2 py-1.5 bg-secondary/30 hover:bg-secondary/50 border border-border/50 rounded-lg transition-colors cursor-default">
                            <span className="text-sm font-medium text-white">{skill}</span>
                            <button
                                onClick={() => handleRemove(skill)}
                                className="text-muted-foreground hover:text-red-400 rounded-full p-0.5 transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                    {skills.length === 0 && (
                        <p className="text-sm text-muted-foreground italic">No skills added yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
