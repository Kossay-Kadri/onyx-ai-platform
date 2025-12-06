import { Briefcase, Plus, Trash2, Calendar } from 'lucide-react';
import { useState } from 'react';
import CustomDatePicker from './CustomDatePicker';

export interface Experience {
    id: number;
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
}

interface ExperienceSectionProps {
    experience: Experience[];
    setExperience: (exp: Experience[]) => void;
}

export default function ExperienceSection({ experience, setExperience }: ExperienceSectionProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [newExp, setNewExp] = useState<Partial<Experience>>({});

    const handleAdd = () => {
        if (newExp.title && newExp.company) {
            setExperience([...experience, {
                id: Date.now(),
                title: newExp.title!,
                company: newExp.company!,
                startDate: newExp.startDate || '',
                endDate: newExp.endDate || '',
                current: newExp.current || false,
                description: newExp.description || ''
            }]);
            setNewExp({});
            setIsAdding(false);
        }
    };

    const formatDate = (date: string) => {
        if (!date) return '';
        return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    };

    const handleDelete = (id: number) => {
        setExperience(experience.filter(e => e.id !== id));
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-400" /> Work Experience
                </h3>
                <button onClick={() => setIsAdding(true)} className="btn-ghost text-xs">
                    <Plus className="w-4 h-4 mr-1" /> Add
                </button>
            </div>

            <div className="space-y-6 relative">
                {/* Timeline Line */}
                <div className="absolute left-2 top-2 bottom-2 w-px bg-border/50"></div>

                {experience.map((exp) => (
                    <div key={exp.id} className="relative pl-8 group">
                        {/* Timeline Dot */}
                        <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-background border-2 border-blue-500 z-10"></div>

                        <div className="bg-secondary/20 p-4 rounded-xl border border-border/50 hover:border-blue-500/30 transition-colors group-hover:bg-secondary/30">
                            <div className="flex justify-between items-start mb-1">
                                <div>
                                    <h4 className="font-bold text-white">{exp.title}</h4>
                                    <div className="text-sm font-medium text-blue-400">{exp.company}</div>
                                </div>
                                <button onClick={() => handleDelete(exp.id)} className="text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
                                <Calendar className="w-3 h-3" />
                                {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {exp.description}
                            </p>
                        </div>
                    </div>
                ))}

                {isAdding && (
                    <div className="relative pl-8 animate-in fade-in slide-in-from-left-2">
                        <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-background border-2 border-dashed border-muted-foreground z-10"></div>
                        <div className="bg-secondary/30 p-4 rounded-xl border border-dashed border-border space-y-3">
                            <input
                                placeholder="Job Title"
                                className="input w-full"
                                value={newExp.title || ''}
                                onChange={e => setNewExp({ ...newExp, title: e.target.value })}
                            />
                            <input
                                placeholder="Company"
                                className="input w-full"
                                value={newExp.company || ''}
                                onChange={e => setNewExp({ ...newExp, company: e.target.value })}
                            />

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <CustomDatePicker
                                        label="Start Date"
                                        value={newExp.startDate}
                                        onChange={(date) => setNewExp({ ...newExp, startDate: date })}
                                        placeholder="Start Date"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <CustomDatePicker
                                        label="End Date"
                                        value={newExp.endDate}
                                        onChange={(date) => setNewExp({ ...newExp, endDate: date })}
                                        placeholder="End Date"
                                        disabled={newExp.current}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="current-role"
                                    checked={newExp.current || false}
                                    onChange={e => setNewExp({ ...newExp, current: e.target.checked })}
                                    className="rounded border-border bg-secondary text-primary focus:ring-primary"
                                />
                                <label htmlFor="current-role" className="text-sm text-muted-foreground cursor-pointer">I currently work here</label>
                            </div>

                            <textarea
                                placeholder="Description of responsibilities..."
                                className="input w-full resize-none"
                                rows={2}
                                value={newExp.description || ''}
                                onChange={e => setNewExp({ ...newExp, description: e.target.value })}
                            />
                            <div className="flex justify-end gap-2">
                                <button onClick={() => setIsAdding(false)} className="btn-ghost text-xs">Cancel</button>
                                <button onClick={handleAdd} className="btn-primary text-xs">Save Position</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
