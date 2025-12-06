import { useState } from 'react';
import { Search, Filter, MoreVertical, Eye, CheckCircle, XCircle, Trash2, AlertTriangle, FileText, FileQuestion, Layers, Flag } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import clsx from 'clsx';
import { toast } from 'sonner';

const MOCK_CONTENT = [
    { id: 1, title: 'Calculus 101 Notes', type: 'Study Pack', author: 'John Doe', status: 'published', date: '2023-11-01', reports: 0 },
    { id: 2, title: 'Physics Final Exam', type: 'Exam', author: 'Jane Smith', status: 'flagged', date: '2023-11-05', reports: 2 },
    { id: 3, title: 'Inappropriate Deck', type: 'Flashcards', author: 'Bob Wilson', status: 'removed', date: '2023-11-02', reports: 5 },
    { id: 4, title: 'Chemistry Basics', type: 'Study Pack', author: 'Alice Brown', status: 'pending', date: '2023-11-06', reports: 0 },
    { id: 5, title: 'History of Rome', type: 'Flashcards', author: 'Charlie Day', status: 'published', date: '2023-10-28', reports: 0 },
    { id: 6, title: 'Biology Midterm', type: 'Exam', author: 'Sarah Connor', status: 'flagged', date: '2023-11-07', reports: 3 },
];

export default function ContentTab() {
    const [content, setContent] = useState(MOCK_CONTENT);
    const [filter, setFilter] = useState('all'); // all, flagged, pending
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');

    const filteredContent = content.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.author.toLowerCase().includes(search.toLowerCase());
        const matchesType = typeFilter === 'all' || item.type === typeFilter;

        if (filter === 'all') return matchesSearch && matchesType;
        if (filter === 'flagged') return matchesSearch && matchesType && item.status === 'flagged';
        if (filter === 'pending') return matchesSearch && matchesType && item.status === 'pending';
        return matchesSearch && matchesType;
    });

    const handleAction = (id: number, action: string) => {
        if (action === 'delete') {
            setContent(prev => prev.filter(c => c.id !== id));
            toast.success('Content deleted successfully');
        } else if (action === 'approve') {
            setContent(prev => prev.map(c => c.id === id ? { ...c, status: 'published', reports: 0 } : c));
            toast.success('Content approved and published');
        } else if (action === 'reject') {
            setContent(prev => prev.map(c => c.id === id ? { ...c, status: 'rejected' } : c));
            toast.success('Content rejected');
        } else if (action === 'flag') {
            setContent(prev => prev.map(c => c.id === id ? { ...c, status: 'flagged', reports: c.reports + 1 } : c));
            toast.info('Content flagged for review');
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'Study Pack': return <FileText className="w-4 h-4 text-blue-400" />;
            case 'Exam': return <FileQuestion className="w-4 h-4 text-purple-400" />;
            case 'Flashcards': return <Layers className="w-4 h-4 text-emerald-400" />;
            default: return <FileText className="w-4 h-4" />;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'published': return <span className="px-2 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">PUBLISHED</span>;
            case 'flagged': return <span className="px-2 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> FLAGGED</span>;
            case 'pending': return <span className="px-2 py-1 rounded-full text-xs font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">PENDING</span>;
            case 'removed': return <span className="px-2 py-1 rounded-full text-xs font-bold bg-gray-500/10 text-gray-500 border border-gray-500/20">REMOVED</span>;
            case 'rejected': return <span className="px-2 py-1 rounded-full text-xs font-bold bg-red-900/10 text-red-400 border border-red-500/20">REJECTED</span>;
            default: return null;
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card p-4 flex items-center justify-between border-l-4 border-l-blue-500">
                    <div>
                        <div className="text-sm text-muted-foreground">Total Content</div>
                        <div className="text-2xl font-bold text-white">{content.length}</div>
                    </div>
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                        <Layers className="w-6 h-6" />
                    </div>
                </div>
                <div className="card p-4 flex items-center justify-between border-l-4 border-l-yellow-500">
                    <div>
                        <div className="text-sm text-muted-foreground">Pending Review</div>
                        <div className="text-2xl font-bold text-white">{content.filter(c => c.status === 'pending').length}</div>
                    </div>
                    <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400">
                        <CheckCircle className="w-6 h-6" />
                    </div>
                </div>
                <div className="card p-4 flex items-center justify-between border-l-4 border-l-red-500">
                    <div>
                        <div className="text-sm text-muted-foreground">Flagged Items</div>
                        <div className="text-2xl font-bold text-white">{content.filter(c => c.status === 'flagged').length}</div>
                    </div>
                    <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
                        <Flag className="w-6 h-6" />
                    </div>
                </div>
            </div>

            {/* Filters & Controls */}
            <div className="card p-4">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                        <button
                            onClick={() => setFilter('all')}
                            className={clsx("px-4 py-2 rounded-lg text-sm font-medium transition-colors", filter === 'all' ? "bg-primary text-white" : "hover:bg-secondary text-muted-foreground")}
                        >
                            All Content
                        </button>
                        <button
                            onClick={() => setFilter('flagged')}
                            className={clsx("px-4 py-2 rounded-lg text-sm font-medium transition-colors", filter === 'flagged' ? "bg-red-500 text-white" : "hover:bg-secondary text-muted-foreground")}
                        >
                            Flagged
                        </button>
                        <button
                            onClick={() => setFilter('pending')}
                            className={clsx("px-4 py-2 rounded-lg text-sm font-medium transition-colors", filter === 'pending' ? "bg-yellow-500 text-black" : "hover:bg-secondary text-muted-foreground")}
                        >
                            Pending
                        </button>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search title or author..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 bg-secondary/50 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                            />
                        </div>
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="pl-9 pr-4 py-2 bg-secondary/50 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none appearance-none"
                            >
                                <option value="all">All Types</option>
                                <option value="Study Pack">Study Pack</option>
                                <option value="Exam">Exam</option>
                                <option value="Flashcards">Flashcards</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-secondary/50 text-xs uppercase text-muted-foreground font-semibold">
                            <tr>
                                <th className="px-6 py-4">Title & Type</th>
                                <th className="px-6 py-4">Author</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Reports</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredContent.length > 0 ? (
                                filteredContent.map((item) => (
                                    <tr key={item.id} className="hover:bg-secondary/20 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-white">{item.title}</div>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                {getTypeIcon(item.type)}
                                                {item.type}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">{item.author}</td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(item.status)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground font-mono">{item.date}</td>
                                        <td className="px-6 py-4">
                                            {item.reports > 0 ? (
                                                <span className="text-red-400 font-bold flex items-center gap-1">
                                                    <AlertTriangle className="w-3 h-3" /> {item.reports}
                                                </span>
                                            ) : (
                                                <span className="text-muted-foreground opacity-50">-</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <DropdownMenu.Root>
                                                <DropdownMenu.Trigger asChild>
                                                    <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground hover:text-white transition-colors">
                                                        <MoreVertical className="w-4 h-4" />
                                                    </button>
                                                </DropdownMenu.Trigger>
                                                <DropdownMenu.Portal>
                                                    <DropdownMenu.Content className="min-w-[150px] bg-card border border-border rounded-lg shadow-xl p-1 z-50 animate-in fade-in zoom-in-95 duration-200" align="end">
                                                        <DropdownMenu.Item className="flex items-center gap-2 px-3 py-2 text-sm rounded cursor-pointer hover:bg-secondary outline-none text-white">
                                                            <Eye className="w-4 h-4 text-blue-400" /> View Details
                                                        </DropdownMenu.Item>
                                                        {item.status !== 'published' && (
                                                            <DropdownMenu.Item
                                                                onClick={() => handleAction(item.id, 'approve')}
                                                                className="flex items-center gap-2 px-3 py-2 text-sm rounded cursor-pointer hover:bg-secondary outline-none text-emerald-400"
                                                            >
                                                                <CheckCircle className="w-4 h-4" /> Approve
                                                            </DropdownMenu.Item>
                                                        )}
                                                        {item.status !== 'flagged' && item.status !== 'rejected' && (
                                                            <DropdownMenu.Item
                                                                onClick={() => handleAction(item.id, 'flag')}
                                                                className="flex items-center gap-2 px-3 py-2 text-sm rounded cursor-pointer hover:bg-secondary outline-none text-yellow-400"
                                                            >
                                                                <Flag className="w-4 h-4" /> Flag
                                                            </DropdownMenu.Item>
                                                        )}
                                                        <DropdownMenu.Separator className="h-px bg-border my-1" />
                                                        <DropdownMenu.Item
                                                            onClick={() => handleAction(item.id, 'delete')}
                                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded cursor-pointer hover:bg-red-500/10 text-red-500 outline-none"
                                                        >
                                                            <Trash2 className="w-4 h-4" /> Delete
                                                        </DropdownMenu.Item>
                                                    </DropdownMenu.Content>
                                                </DropdownMenu.Portal>
                                            </DropdownMenu.Root>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                                        <FileQuestion className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                        <p>No content found matching your filters.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
