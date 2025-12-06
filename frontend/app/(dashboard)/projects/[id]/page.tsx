'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    ArrowLeft,
    MoreVertical,
    Edit,
    Share2,
    Trash2,
    Calendar,
    BookOpen,
    FileText,
    Clock,
    Plus,
    CheckCircle2
} from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { toast } from 'sonner';

// Mock data matching specific project IDs from the list page for demo purposes
const projectDatabase: Record<string, any> = {
    '1': {
        id: '1',
        name: 'AI Learning Path',
        description: 'My journey to learn artificial intelligence',
        tags: ['AI', 'ML', 'Deep Learning'],
        createdAt: '2024-01-15T10:30:00Z',
        items: [
            { id: '101', title: 'Introduction to Machine Learning', type: 'STUDY_PACK', status: 'completed' },
            { id: '102', title: 'Neural Networks Basics', type: 'STUDY_PACK', status: 'completed' },
            { id: '103', title: 'AI Ethics Essay', type: 'doc', status: 'in_progress' }
        ],
        roadmap: [
            { id: 'r1', title: 'Math Foundations', status: 'completed' },
            { id: 'r2', title: 'Python for Data Science', status: 'completed' },
            { id: 'r3', title: 'ML Algorithms', status: 'in_progress' },
            { id: 'r4', title: 'Deep Learning', status: 'pending' },
        ]
    },
    '2': {
        id: '2',
        name: 'Web Development Bootcamp',
        description: 'Full-stack web development resources',
        tags: ['React', 'Node.js', 'TypeScript'],
        createdAt: '2024-01-10T14:00:00Z',
        items: [
            { id: '201', title: 'React Hooks Deep Dive', type: 'STUDY_PACK', status: 'completed' },
            { id: '202', title: 'Next.js 14 Guide', type: 'STUDY_PACK', status: 'in_progress' }
        ],
        roadmap: []
    }
};

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [project, setProject] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetch
        const timer = setTimeout(() => {
            const data = projectDatabase[params.id];
            if (data) {
                setProject(data);
            } else {
                // Return generic data if ID doesn't match mocks
                setProject({
                    id: params.id,
                    name: `Project ${params.id}`,
                    description: 'This is a project description.',
                    tags: ['General', 'Study'],
                    createdAt: new Date().toISOString(),
                    items: [],
                    roadmap: []
                });
            }
            setIsLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, [params.id]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-muted-foreground animate-pulse">Loading project...</div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-white mb-2">Project not found</h2>
                <Link href="/projects" className="text-primary hover:underline">
                    Return to Projects
                </Link>
            </div>
        );
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <div className="max-w-6xl mx-auto pb-12">
            {/* Header */}
            <div className="mb-8">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white mb-4 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Projects
                </Link>

                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">{project.name}</h1>
                        <p className="text-muted-foreground max-w-2xl">{project.description}</p>
                    </div>

                    <div className="flex gap-2">
                        <button className="btn-secondary gap-2">
                            <Share2 className="h-4 w-4" />
                            Share
                        </button>
                        <DropdownMenu.Root>
                            <DropdownMenu.Trigger asChild>
                                <button className="btn-secondary px-2">
                                    <MoreVertical className="h-4 w-4" />
                                </button>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Portal>
                                <DropdownMenu.Content className="dropdown-content" align="end">
                                    <DropdownMenu.Item className="dropdown-item">
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit Project
                                    </DropdownMenu.Item>
                                    <DropdownMenu.Item className="dropdown-item text-error hover:bg-error/10">
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete Project
                                    </DropdownMenu.Item>
                                </DropdownMenu.Content>
                            </DropdownMenu.Portal>
                        </DropdownMenu.Root>
                    </div>
                </div>

                <div className="flex gap-4 mt-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Created {formatDate(project.createdAt)}
                    </div>
                    <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {project.items.length} items
                    </div>
                </div>

                <div className="flex gap-2 mt-4">
                    {project.tags.map((tag: string) => (
                        <span key={tag} className="badge bg-secondary text-muted-foreground">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content: Items */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-white">Project Content</h2>
                        <button className="btn-secondary size-sm gap-2">
                            <Plus className="h-4 w-4" />
                            Add Item
                        </button>
                    </div>

                    <div className="space-y-3">
                        {project.items.length > 0 ? (
                            project.items.map((item: any) => (
                                <div key={item.id} className="card p-4 flex items-center justify-between group hover:border-primary/30 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                                            {item.type === 'STUDY_PACK' ? (
                                                <BookOpen className="h-5 w-5 text-primary" />
                                            ) : (
                                                <FileText className="h-5 w-5 text-accent-purple" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-white group-hover:text-primary transition-colors">
                                                {item.title}
                                            </h3>
                                            <div className="text-xs text-muted-foreground capitalize">
                                                {item.type.replace('_', ' ').toLowerCase()} • {item.status.replace('_', ' ')}
                                            </div>
                                        </div>
                                    </div>
                                    <button className="btn-secondary size-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                        Open
                                    </button>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 border border-dashed border-border rounded-xl">
                                <p className="text-muted-foreground">No items in this project yet.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar: Roadmap & Stats */}
                <div className="space-y-6">
                    <div className="card">
                        <h2 className="card-title mb-4">Roadmap Progress</h2>
                        {project.roadmap.length > 0 ? (
                            <div className="space-y-4">
                                {project.roadmap.map((step: any, idx: number) => (
                                    <div key={step.id} className="relative flex gap-3">
                                        {idx !== project.roadmap.length - 1 && (
                                            <div className="absolute left-[11px] top-6 bottom-[-20px] w-px bg-border" />
                                        )}
                                        <div className={`
                                            w-6 h-6 rounded-full flex items-center justify-center border-2 z-10 bg-card
                                            ${step.status === 'completed'
                                                ? 'border-success text-success'
                                                : step.status === 'in_progress'
                                                    ? 'border-primary text-primary'
                                                    : 'border-muted text-muted-foreground'
                                            }
                                        `}>
                                            {step.status === 'completed' ? (
                                                <CheckCircle2 className="h-3 w-3" />
                                            ) : (
                                                <div className={`h-2 w-2 rounded-full ${step.status === 'in_progress' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                            )}
                                        </div>
                                        <div className="flex-1 pb-1">
                                            <h4 className={`text-sm font-medium ${step.status === 'completed' ? 'text-muted-foreground line-through' : 'text-white'}`}>
                                                {step.title}
                                            </h4>
                                            <span className="text-xs text-muted-foreground capitalize">
                                                {step.status.replace('_', ' ')}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">No roadmap defined.</p>
                        )}
                    </div>

                    <div className="card bg-gradient-to-br from-primary/10 to-accent-purple/10 border-primary/20">
                        <h3 className="font-semibold text-white mb-2">Weekly Goal</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="text-sm">2.5 / 5 hours studied</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '50%' }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
