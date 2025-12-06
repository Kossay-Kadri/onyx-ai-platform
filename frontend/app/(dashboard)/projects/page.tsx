'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
    Plus,
    FolderKanban,
    BookOpen,
    FileText,
    Calendar,
    MoreVertical,
    Edit,
    Share2,
    Trash2,
    ChevronRight,
    Save,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { clsx } from 'clsx';

// Sample data
const initialProjects = [
    {
        id: '1',
        name: 'AI Learning Path',
        description: 'My journey to learn artificial intelligence',
        speciality: 'Artificial Intelligence',
        tags: ['AI', 'ML', 'Deep Learning'],
        itemsCount: 5,
        mainRoadmap: 'ML Fundamentals',
        createdAt: '2024-01-15T10:30:00Z',
    },
    {
        id: '2',
        name: 'Web Development Bootcamp',
        description: 'Full-stack web development resources',
        speciality: 'Software Engineering',
        tags: ['React', 'Node.js', 'TypeScript'],
        itemsCount: 8,
        mainRoadmap: 'MERN Stack Roadmap',
        createdAt: '2024-01-10T14:00:00Z',
    },
    {
        id: '3',
        name: 'Data Science Masters',
        description: 'Comprehensive data science study materials',
        speciality: 'Data Science',
        tags: ['Python', 'Statistics', 'Visualization'],
        itemsCount: 12,
        createdAt: '2024-01-05T09:00:00Z',
    },
];

export default function ProjectsPage() {
    const [projects, setProjects] = useState(initialProjects);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [newProjectDescription, setNewProjectDescription] = useState('');
    const [newProjectTags, setNewProjectTags] = useState('');
    const [editingProject, setEditingProject] = useState<typeof initialProjects[0] | null>(null);
    const [deletingProject, setDeletingProject] = useState<typeof initialProjects[0] | null>(null);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const handleCreateProject = () => {
        if (!newProjectName.trim()) {
            toast.error('Please enter a project name');
            return;
        }

        const newProject = {
            id: Date.now().toString(),
            name: newProjectName,
            description: newProjectDescription,
            speciality: '',
            tags: newProjectTags.split(',').map(t => t.trim()).filter(Boolean),
            itemsCount: 0,
            createdAt: new Date().toISOString(),
        };

        setProjects([newProject, ...projects]);
        toast.success(`Project "${newProjectName}" created successfully!`);
        setNewProjectName('');
        setNewProjectDescription('');
        setNewProjectTags('');
        setIsCreateOpen(false);
    };

    const handleEditProject = (project: typeof initialProjects[0]) => {
        setEditingProject({ ...project });
        setIsEditOpen(true);
    };

    const handleSaveEdit = () => {
        if (editingProject) {
            setProjects(projects.map(p =>
                p.id === editingProject.id ? editingProject : p
            ));
            toast.success(`Project "${editingProject.name}" updated!`);
            setIsEditOpen(false);
            setEditingProject(null);
        }
    };

    const handleDeleteProject = (project: typeof initialProjects[0]) => {
        setDeletingProject(project);
        setIsDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (deletingProject) {
            setProjects(projects.filter(p => p.id !== deletingProject.id));
            toast.success(`Project "${deletingProject.name}" deleted`);
            setIsDeleteOpen(false);
            setDeletingProject(null);
        }
    };

    const handleShare = (project: typeof initialProjects[0]) => {
        const shareUrl = `${window.location.origin}/projects/${project.id}/share`;
        navigator.clipboard.writeText(shareUrl);
        toast.success('Share link copied to clipboard!');
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
                    <p className="text-muted-foreground">
                        Organize your study packs and documents into collections.
                    </p>
                </div>
                <Dialog.Root open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <Dialog.Trigger asChild>
                        <button className="btn-primary gap-2">
                            <Plus className="h-4 w-4" />
                            New Project
                        </button>
                    </Dialog.Trigger>
                    <Dialog.Portal>
                        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
                        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg z-50">
                            <Dialog.Title className="text-xl font-semibold text-white mb-4">
                                Create New Project
                            </Dialog.Title>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="project-name" className="label mb-2 block">Project Name *</label>
                                    <input
                                        id="project-name"
                                        type="text"
                                        value={newProjectName}
                                        onChange={(e) => setNewProjectName(e.target.value)}
                                        placeholder="e.g., Machine Learning Journey"
                                        className="input"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project-desc" className="label mb-2 block">
                                        Description (optional)
                                    </label>
                                    <textarea
                                        id="project-desc"
                                        value={newProjectDescription}
                                        onChange={(e) => setNewProjectDescription(e.target.value)}
                                        placeholder="What is this project about?"
                                        rows={3}
                                        className="input resize-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project-tags" className="label mb-2 block">
                                        Tags (comma separated)
                                    </label>
                                    <input
                                        id="project-tags"
                                        type="text"
                                        value={newProjectTags}
                                        onChange={(e) => setNewProjectTags(e.target.value)}
                                        placeholder="e.g., AI, Python, Machine Learning"
                                        className="input"
                                    />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <Dialog.Close asChild>
                                        <button className="btn-secondary flex-1">Cancel</button>
                                    </Dialog.Close>
                                    <button
                                        onClick={handleCreateProject}
                                        className="btn-primary flex-1 gap-2"
                                    >
                                        <Plus className="h-4 w-4" />
                                        Create Project
                                    </button>
                                </div>
                            </div>
                        </Dialog.Content>
                    </Dialog.Portal>
                </Dialog.Root>
            </div>

            {/* Projects Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="card group hover:border-primary/30 transition-all relative"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <Link
                                href={`/projects/${project.id}`}
                                className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent-purple/20 flex items-center justify-center"
                            >
                                <FolderKanban className="h-6 w-6 text-primary" />
                            </Link>
                            <DropdownMenu.Root>
                                <DropdownMenu.Trigger asChild>
                                    <button
                                        className="p-2 rounded-lg hover:bg-secondary transition-all z-10"
                                        title="Project actions"
                                    >
                                        <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                    </button>
                                </DropdownMenu.Trigger>
                                <DropdownMenu.Portal>
                                    <DropdownMenu.Content
                                        className="min-w-[150px] rounded-xl border border-border bg-card p-1 shadow-lg z-50"
                                        align="end"
                                        sideOffset={5}
                                    >
                                        <DropdownMenu.Item
                                            onSelect={() => handleEditProject(project)}
                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                        >
                                            <Edit className="h-4 w-4" />
                                            Edit
                                        </DropdownMenu.Item>
                                        <DropdownMenu.Item
                                            onSelect={() => handleShare(project)}
                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                        >
                                            <Share2 className="h-4 w-4" />
                                            Share
                                        </DropdownMenu.Item>
                                        <DropdownMenu.Separator className="my-1 h-px bg-border" />
                                        <DropdownMenu.Item
                                            onSelect={() => handleDeleteProject(project)}
                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-error/10 text-error outline-none"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                            Delete
                                        </DropdownMenu.Item>
                                    </DropdownMenu.Content>
                                </DropdownMenu.Portal>
                            </DropdownMenu.Root>
                        </div>

                        <Link href={`/projects/${project.id}`} className="block">
                            <h3 className="text-lg font-semibold text-white mb-1 hover:text-primary transition-colors">
                                {project.name}
                            </h3>
                        </Link>
                        {project.description && (
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {project.description}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="badge bg-secondary text-muted-foreground"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-border pt-4">
                            <span className="flex items-center gap-1">
                                <BookOpen className="h-4 w-4" />
                                {project.itemsCount} items
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {formatDate(project.createdAt)}
                            </span>
                        </div>

                        {project.mainRoadmap && (
                            <Link href={`/projects/${project.id}`} className="block mt-3 pt-3 border-t border-border group/roadmap">
                                <div className="text-xs text-muted-foreground mb-1">
                                    Main Roadmap
                                </div>
                                <div className="flex items-center gap-2 text-sm text-primary group-hover/roadmap:underline">
                                    <FileText className="h-4 w-4" />
                                    {project.mainRoadmap}
                                    <ChevronRight className="h-3 w-3 ml-auto" />
                                </div>
                            </Link>
                        )}
                    </div>
                ))}

                {/* Empty state / Create new */}
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="card border-dashed hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center text-center min-h-[250px] group"
                >
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <Plus className="h-6 w-6 text-muted-foreground group-hover:text-primary" />
                    </div>
                    <span className="text-muted-foreground group-hover:text-white transition-colors">
                        Create New Project
                    </span>
                </button>
            </div>

            {/* Edit Project Dialog */}
            <Dialog.Root open={isEditOpen} onOpenChange={setIsEditOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg z-50">
                        <Dialog.Title className="text-xl font-semibold text-white mb-4">
                            Edit Project
                        </Dialog.Title>
                        {editingProject && (
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="edit-name" className="label mb-2 block">Project Name</label>
                                    <input
                                        id="edit-name"
                                        type="text"
                                        value={editingProject.name}
                                        onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                                        className="input"
                                        placeholder="Project name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="edit-desc" className="label mb-2 block">Description</label>
                                    <textarea
                                        id="edit-desc"
                                        value={editingProject.description}
                                        onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                                        rows={3}
                                        className="input resize-none"
                                        placeholder="Project description"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="edit-tags" className="label mb-2 block">Tags (comma separated)</label>
                                    <input
                                        id="edit-tags"
                                        type="text"
                                        value={editingProject.tags.join(', ')}
                                        onChange={(e) => setEditingProject({
                                            ...editingProject,
                                            tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                                        })}
                                        className="input"
                                        placeholder="e.g., AI, Python"
                                    />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <Dialog.Close asChild>
                                        <button className="btn-secondary flex-1">Cancel</button>
                                    </Dialog.Close>
                                    <button
                                        onClick={handleSaveEdit}
                                        className="btn-primary flex-1 gap-2"
                                    >
                                        <Save className="h-4 w-4" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>

            {/* Delete Confirmation Dialog */}
            <AlertDialog.Root open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
                <AlertDialog.Portal>
                    <AlertDialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
                    <AlertDialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg z-50">
                        <AlertDialog.Title className="text-xl font-semibold text-white mb-2">
                            Delete Project
                        </AlertDialog.Title>
                        <AlertDialog.Description className="text-muted-foreground mb-6">
                            Are you sure you want to delete &quot;{deletingProject?.name}&quot;? This action cannot be undone.
                        </AlertDialog.Description>
                        <div className="flex gap-3">
                            <AlertDialog.Cancel asChild>
                                <button className="btn-secondary flex-1">Cancel</button>
                            </AlertDialog.Cancel>
                            <AlertDialog.Action asChild>
                                <button
                                    onClick={confirmDelete}
                                    className="btn-primary flex-1 bg-error hover:bg-error/90 gap-2"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete
                                </button>
                            </AlertDialog.Action>
                        </div>
                    </AlertDialog.Content>
                </AlertDialog.Portal>
            </AlertDialog.Root>
        </div>
    );
}
