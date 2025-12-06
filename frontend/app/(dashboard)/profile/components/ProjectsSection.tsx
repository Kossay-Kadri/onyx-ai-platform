import { Layers, Plus, Link, Trash2, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

export interface Project {
    id: number;
    title: string;
    tags: string[];
    image: string;
    description: string;
    link?: string;
}

interface ProjectsSectionProps {
    projects: Project[];
    setProjects: (p: Project[]) => void;
}

export default function ProjectsSection({ projects, setProjects }: ProjectsSectionProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [newProj, setNewProj] = useState<Partial<Project>>({ tags: [] });
    const [tagInput, setTagInput] = useState('');

    const handleAdd = () => {
        if (newProj.title) {
            setProjects([...projects, {
                id: Date.now(),
                title: newProj.title,
                tags: newProj.tags || [],
                image: newProj.image || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop',
                description: newProj.description || '',
                link: newProj.link
            }]);
            setNewProj({ tags: [] });
            setIsAdding(false);
        }
    };

    const handleAddTag = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && tagInput) {
            e.preventDefault();
            setNewProj({ ...newProj, tags: [...(newProj.tags || []), tagInput] });
            setTagInput('');
        }
    };

    const handleDelete = (id: number) => {
        setProjects(projects.filter(p => p.id !== id));
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-pink-400" /> Key Projects
                </h3>
                <button onClick={() => setIsAdding(true)} className="btn-ghost text-xs">
                    <Plus className="w-4 h-4 mr-1" /> Add Project
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((proj) => (
                    <div key={proj.id} className="group relative rounded-xl overflow-hidden bg-secondary/10 border border-border/50 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                        {/* Image */}
                        <div className="h-40 overflow-hidden relative">
                            <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                                <h4 className="font-bold text-white text-lg">{proj.title}</h4>
                            </div>
                            <button
                                onClick={() => handleDelete(proj.id)}
                                className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-lg opacity-0 group-hover:opacity-100 backdrop-blur-sm hover:bg-red-500/80 transition-all"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-4 space-y-3">
                            <div className="flex flex-wrap gap-2">
                                {proj.tags.map(tag => (
                                    <span key={tag} className="text-xs px-2 py-1 bg-secondary rounded-lg text-muted-foreground border border-border/50">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                {proj.description}
                            </p>
                            {proj.link && (
                                <a href={proj.link} target="_blank" className="flex items-center text-xs text-pink-400 hover:text-pink-300 font-medium mt-2">
                                    <Link className="w-3 h-3 mr-1" /> View Project
                                </a>
                            )}
                        </div>
                    </div>
                ))}

                {isAdding && (
                    <div className="rounded-xl border border-dashed border-border bg-secondary/10 p-4 space-y-3 animate-in fade-in">
                        <input
                            placeholder="Project Title"
                            className="input w-full"
                            value={newProj.title || ''}
                            onChange={e => setNewProj({ ...newProj, title: e.target.value })}
                        />
                        <input
                            placeholder="Image URL (Unsplash...)"
                            className="input w-full text-xs"
                            value={newProj.image || ''}
                            onChange={e => setNewProj({ ...newProj, image: e.target.value })}
                        />
                        <textarea
                            placeholder="Short description..."
                            className="input w-full resize-none text-sm"
                            rows={2}
                            value={newProj.description || ''}
                            onChange={e => setNewProj({ ...newProj, description: e.target.value })}
                        />
                        <div className="space-y-1">
                            <div className="flex flex-wrap gap-2">
                                {newProj.tags?.map((tag, i) => (
                                    <span key={i} className="text-xs px-1.5 py-0.5 bg-primary/20 text-primary rounded">{tag}</span>
                                ))}
                            </div>
                            <input
                                placeholder="Add Tag (Enter)"
                                className="input w-full text-xs"
                                value={tagInput}
                                onChange={e => setTagInput(e.target.value)}
                                onKeyDown={handleAddTag}
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <button onClick={() => setIsAdding(false)} className="btn-ghost text-xs">Cancel</button>
                            <button onClick={handleAdd} className="btn-primary text-xs">Save</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
