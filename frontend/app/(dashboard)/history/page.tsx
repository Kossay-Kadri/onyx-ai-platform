'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import {
    Search,
    BookOpen,
    FileText,
    Calendar,
    Eye,
    Copy,
    Trash2,
    MoreVertical,
    RefreshCw,
    Edit,
    Download,
    Share2,
} from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import * as Dialog from '@radix-ui/react-dialog';
import { useHistory, HistoryItem } from '@/lib/history-context';

const typeFilters = [
    { value: 'all', label: 'All Types' },
    { value: 'STUDY_PACK', label: 'Study Packs' },
    { value: 'CV', label: 'CVs' },
    { value: 'COVER_LETTER', label: 'Cover Letters' },
    { value: 'PROJECT_OUTLINE', label: 'Outlines' },
];

export default function HistoryPage() {
    const { items, removeItem, updateItem, addItem } = useHistory();
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deletingItem, setDeletingItem] = useState<HistoryItem | null>(null);
    const [renameOpen, setRenameOpen] = useState(false);
    const [renamingItem, setRenamingItem] = useState<HistoryItem | null>(null);
    const [newName, setNewName] = useState('');

    const filteredItems = items.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.subject?.toLowerCase().includes(search.toLowerCase());
        const matchesType = typeFilter === 'all' || item.type === typeFilter;
        return matchesSearch && matchesType;
    });

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'STUDY_PACK':
                return BookOpen;
            case 'CV':
            case 'COVER_LETTER':
            case 'PROJECT_OUTLINE':
                return FileText;
            default:
                return FileText;
        }
    };

    const getTypeBadgeColor = (type: string) => {
        switch (type) {
            case 'STUDY_PACK':
                return 'bg-primary/20 text-primary';
            case 'CV':
                return 'bg-accent-purple/20 text-accent-purple';
            case 'COVER_LETTER':
                return 'bg-accent-pink/20 text-accent-pink';
            case 'PROJECT_OUTLINE':
                return 'bg-accent-amber/20 text-accent-amber';
            default:
                return 'bg-secondary text-muted-foreground';
        }
    };

    const handleView = (item: HistoryItem) => {
        if (item.type === 'STUDY_PACK') {
            toast.info(`Opening "${item.title}"...`);
            router.push(`/study/${item.id}`);
        } else {
            toast.info('Only Study Packs can be viewed in detail currently.');
        }
    };

    const handleDuplicate = (item: HistoryItem) => {
        addItem({
            ...item,
            title: `${item.title} (Copy)`,
            status: 'completed',
        });
        toast.success(`"${item.title}" duplicated successfully`);
    };

    const handleRename = (item: HistoryItem) => {
        setRenamingItem(item);
        setNewName(item.title);
        setRenameOpen(true);
    };

    const confirmRename = () => {
        if (renamingItem && newName.trim()) {
            updateItem(renamingItem.id, { title: newName });
            toast.success('Renamed successfully');
            setRenameOpen(false);
            setRenamingItem(null);
        }
    };

    const handleRegenerate = (item: HistoryItem) => {
        toast.loading('Regenerating...', { id: 'regen' });
        setTimeout(() => {
            toast.success(`"${item.title}" regenerated successfully!`, { id: 'regen' });
        }, 2000);
    };

    const handleDelete = (item: HistoryItem) => {
        setDeletingItem(item);
        setDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (deletingItem) {
            removeItem(deletingItem.id);
            toast.success(`"${deletingItem.title}" deleted`);
            setDeleteOpen(false);
            setDeletingItem(null);
        }
    };

    const generatePdf = (item: HistoryItem) => {
        try {
            // @ts-ignore
            if (!window.jspdf) {
                toast.error('PDF Generator library not loaded yet. Please try again in a moment.');
                return;
            }
            // @ts-ignore
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            // Branding
            doc.setFontSize(22);
            doc.setTextColor(139, 92, 246); // Primary color approx
            doc.text('Onyx AI', 10, 20);

            doc.setFontSize(12);
            doc.setTextColor(100, 100, 100);
            doc.text('Smart Study Companion', 10, 26);

            // Title
            doc.setFontSize(18);
            doc.setTextColor(0, 0, 0);
            doc.text(item.title, 10, 40);

            // Metadata
            doc.setFontSize(11);
            doc.setTextColor(80, 80, 80);
            let y = 50;
            if (item.subject) {
                doc.text(`Subject: ${item.subject}`, 10, y);
                y += 7;
            }
            if (item.chapter) {
                doc.text(`Chapter: ${item.chapter}`, 10, y);
                y += 7;
            }
            doc.text(`Generated: ${new Date().toLocaleDateString()}`, 10, y);

            // Divider
            doc.setDrawColor(200, 200, 200);
            doc.line(10, y + 5, 200, y + 5);

            // Content Placeholder
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text('Content:', 10, y + 20);
            doc.setFontSize(10);
            const content = "This study pack includes generated summaries, quizzes, and resources curated by Onyx AI.\n\n(Full content would appear here in production version)";
            doc.text(content, 10, y + 30);

            doc.save(`${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
            toast.success('PDF downloaded successfully');
        } catch (error) {
            console.error(error);
            toast.error('Failed to generate PDF');
        }
    };

    const handleDownload = (item: HistoryItem) => {
        if (item.type === 'STUDY_PACK') {
            toast.info(`Preparing PDF for "${item.title}"...`);

            // Load jsPDF if not present
            // @ts-ignore
            if (typeof window.jspdf === 'undefined') {
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
                script.onload = () => generatePdf(item);
                script.onerror = () => toast.error('Could not load PDF generator');
                document.body.appendChild(script);
            } else {
                generatePdf(item);
            }
        } else {
            // Assume CV/Word for others
            toast.info(`Preparing Word Document for "${item.title}"...`);

            const content = `
                <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                <head><meta charset='utf-8'><title>${item.title}</title></head>
                <body style="font-family: Arial, sans-serif;">
                    <h1 style="color: #8b5cf6;">${item.title}</h1>
                    <p style="color: #666;">Generated by Onyx AI</p>
                    <hr/>
                    <h2>Document Content</h2>
                    <p>This is a placeholder for your ${item.type.toLowerCase().replace('_', ' ')}.</p>
                    <p><strong>Note:</strong> In the full version, your actual generated content will appear here.</p>
                </body>
                </html>
            `;

            const blob = new Blob([content], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.doc`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast.success(`Word document downloaded`);
        }
    };

    const handleShare = (item: HistoryItem) => {
        const shareUrl = `${window.location.origin}/shared/${item.id}`;
        navigator.clipboard.writeText(shareUrl);
        toast.success('Share link copied to clipboard!');
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">History</h1>
                <p className="text-muted-foreground">
                    View and manage all your generated study packs and documents.
                </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by title or subject..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input pl-10"
                        aria-label="Search history"
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    {typeFilters.map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setTypeFilter(filter.value)}
                            className={clsx(
                                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                typeFilter === filter.value
                                    ? 'bg-primary text-white'
                                    : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                            )}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results count */}
            <div className="text-sm text-muted-foreground mb-4">
                {filteredItems.length} item(s)
            </div>

            {/* History List */}
            <div className="space-y-3">
                {filteredItems.map((item) => {
                    const Icon = getTypeIcon(item.type);
                    return (
                        <div
                            key={item.id}
                            className="card flex items-center gap-4 hover:border-primary/30 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                                <Icon className="h-6 w-6 text-primary" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-semibold text-foreground truncate">
                                        {item.title}
                                    </h3>
                                    <span
                                        className={clsx(
                                            'badge text-xs',
                                            getTypeBadgeColor(item.type)
                                        )}
                                    >
                                        {item.type.replace('_', ' ')}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    {item.subject && (
                                        <span>
                                            {item.subject}
                                            {item.chapter && ` · ${item.chapter}`}
                                        </span>
                                    )}
                                    {item.sectionsCount && (
                                        <span>{item.sectionsCount} sections</span>
                                    )}
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        {formatDate(item.createdAt)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleView(item)}
                                    className="btn-ghost p-2"
                                    title="View"
                                >
                                    <Eye className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => handleDuplicate(item)}
                                    className="btn-ghost p-2"
                                    title="Duplicate"
                                >
                                    <Copy className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => handleDownload(item)}
                                    className="btn-ghost p-2"
                                    title="Download"
                                >
                                    <Download className="h-4 w-4" />
                                </button>
                                <DropdownMenu.Root>
                                    <DropdownMenu.Trigger asChild>
                                        <button className="btn-ghost p-2" title="More options">
                                            <MoreVertical className="h-4 w-4" />
                                        </button>
                                    </DropdownMenu.Trigger>
                                    <DropdownMenu.Portal>
                                        <DropdownMenu.Content
                                            className="min-w-[150px] rounded-xl border border-border bg-card p-1 shadow-lg z-50"
                                            align="end"
                                        >
                                            <DropdownMenu.Item
                                                onClick={() => handleRename(item)}
                                                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                            >
                                                <Edit className="h-4 w-4" />
                                                Rename
                                            </DropdownMenu.Item>
                                            <DropdownMenu.Item
                                                onClick={() => handleRegenerate(item)}
                                                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                            >
                                                <RefreshCw className="h-4 w-4" />
                                                Re-generate
                                            </DropdownMenu.Item>
                                            <DropdownMenu.Item
                                                onClick={() => handleShare(item)}
                                                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                            >
                                                <Share2 className="h-4 w-4" />
                                                Share
                                            </DropdownMenu.Item>
                                            <DropdownMenu.Separator className="my-1 h-px bg-border" />
                                            <DropdownMenu.Item
                                                onClick={() => handleDelete(item)}
                                                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-error/10 text-error outline-none"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                Delete
                                            </DropdownMenu.Item>
                                        </DropdownMenu.Content>
                                    </DropdownMenu.Portal>
                                </DropdownMenu.Root>
                            </div>
                        </div>
                    );
                })}

                {filteredItems.length === 0 && (
                    <div className="text-center py-12">
                        <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">
                            No items found
                        </h3>
                        <p className="text-muted-foreground">
                            Try adjusting your search or filters, or generate a new study pack.
                        </p>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Dialog */}
            <AlertDialog.Root open={deleteOpen} onOpenChange={setDeleteOpen}>
                <AlertDialog.Portal>
                    <AlertDialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
                    <AlertDialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg z-50">
                        <AlertDialog.Title className="text-xl font-semibold text-white mb-2">
                            Delete Item
                        </AlertDialog.Title>
                        <AlertDialog.Description className="text-muted-foreground mb-6">
                            Are you sure you want to delete &quot;{deletingItem?.title}&quot;? This action cannot be undone.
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

            {/* Rename Dialog */}
            <Dialog.Root open={renameOpen} onOpenChange={setRenameOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-lg z-50">
                        <Dialog.Title className="text-xl font-semibold text-white mb-4">
                            Rename Item
                        </Dialog.Title>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="rename-input" className="label mb-2 block">New Name</label>
                                <input
                                    id="rename-input"
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    className="input"
                                    autoFocus
                                    placeholder="Enter new name"
                                />
                            </div>
                            <div className="flex gap-3">
                                <Dialog.Close asChild>
                                    <button className="btn-secondary flex-1">Cancel</button>
                                </Dialog.Close>
                                <button
                                    onClick={confirmRename}
                                    className="btn-primary flex-1"
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    );
}
