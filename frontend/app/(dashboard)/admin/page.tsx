'use client';

import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import * as Dialog from '@radix-ui/react-dialog';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
    Activity, LayoutDashboard, MoreVertical, Settings,
    Trash2, Users, Search, BrainCircuit,
    Cpu, Key, Bot, Shield, BarChart3, Package, CreditCard,
    DollarSign, UserCheck, UserCog, Ban, Share2, Save, AlertTriangle, ClipboardList, Download
} from 'lucide-react';
import clsx from 'clsx';
import { toast } from 'sonner';

// Import Components
import FinanceTab from './components/FinanceTab';
import PlansTab from './components/PlansTab';
import AffiliatesTab from './components/AffiliatesTab';
import OverviewTab from './components/OverviewTab';
import ContentTab from './components/ContentTab';
import SettingsTab from './components/SettingsTab';
import AuditLogTab from './components/AuditLogTab';

/* --- MOCK DATA --- */
const initialUsers = [
    {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        role: 'ADMIN',
        status: 'active',
        lastActive: '2 mins ago',
        engagementScore: 92,
        psychographics: ['Visual Learner', 'Consistent', 'Night Owl'],
        plan: 'Scholar Pro',
        createdAt: 'Oct 12, 2023',
        toolUsage: { flashcards: 45, exams: 20, chat: 35 }
    },
    {
        id: '2',
        name: 'Bob Smith',
        email: 'bob@example.com',
        role: 'USER',
        status: 'active',
        lastActive: '1 day ago',
        engagementScore: 65,
        psychographics: ['Crammer', 'Text-Based'],
        plan: 'Free',
        createdAt: 'Nov 01, 2023',
        toolUsage: { flashcards: 10, exams: 5, chat: 85 }
    },
    {
        id: '3',
        name: 'Charlie Brown',
        email: 'charlie@example.com',
        role: 'USER',
        status: 'suspended',
        lastActive: '14 days ago',
        engagementScore: 12,
        psychographics: ['Disengaged'],
        plan: 'Free',
        createdAt: 'Sep 20, 2023',
        toolUsage: { flashcards: 0, exams: 0, chat: 10 }
    },
];

const ACTIVE_USERS_STATS = {
    yesterday: 842,
    last3days: 2100,
    last7days: 4500,
    last14days: 8200,
    last30days: 15400,
    thisMonth: 18200
};

const NEW_USERS_STATS = {
    yesterday: 120,
    last3days: 350,
    last7days: 750,
    last14days: 1200,
    last30days: 2800,
    thisMonth: 3100
};

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [userSearch, setUserSearch] = useState('');
    const [users, setUsers] = useState(initialUsers);

    // Dialog states
    const [viewUserOpen, setViewUserOpen] = useState(false);
    const [viewingUser, setViewingUser] = useState<typeof initialUsers[0] | null>(null);

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
            user.email.toLowerCase().includes(userSearch.toLowerCase())
    );
    // User actions
    const handleViewUser = (user: typeof initialUsers[0]) => {
        setViewingUser(user);
        setViewUserOpen(true);
    };

    const handleChangeRole = (userId: string) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                const newRole = user.role === 'USER' ? 'ADMIN' : 'USER';
                toast.success(`Changed ${user.name}'s role to ${newRole}`);
                return { ...user, role: newRole };
            }
            return user;
        }));
    };

    const handleSuspendUser = (userId: string) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                const newStatus = user.status === 'active' ? 'suspended' : 'active';
                toast.success(`${user.name} has been ${newStatus === 'suspended' ? 'suspended' : 'reactivated'}`);
                return { ...user, status: newStatus };
            }
            return user;
        }));
    };


    return (
        <div className="max-w-7xl mx-auto pb-20">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-6 w-6 text-primary" />
                    <h1 className="text-3xl font-bold text-white">Admin Console</h1>
                </div>
                <p className="text-muted-foreground">
                    System command center.
                </p>
            </div>

            <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
                <Tabs.List className="flex gap-2 mb-8 border-b border-border pb-1 overflow-x-auto">
                    {[
                        { value: 'overview', label: 'Overview', icon: LayoutDashboard },
                        { value: 'finance', label: 'Finance', icon: DollarSign },
                        { value: 'plans', label: 'Plans', icon: CreditCard },
                        { value: 'users', label: 'Users', icon: Users },
                        { value: 'affiliation', label: 'Affiliation', icon: Share2 },
                        { value: 'content', label: 'Content', icon: Package },
                        { value: 'ai-config', label: 'AI Config', icon: BrainCircuit },
                        { value: 'audit-logs', label: 'Audit Logs', icon: ClipboardList },
                        { value: 'settings', label: 'Settings', icon: Settings },
                    ].map((tab) => (
                        <Tabs.Trigger
                            key={tab.value}
                            value={tab.value}
                            className={clsx(
                                'flex items-center gap-2 px-4 py-3 rounded-t-lg text-sm font-medium transition-all border-b-2',
                                activeTab === tab.value
                                    ? 'border-primary text-primary bg-primary/5'
                                    : 'border-transparent text-muted-foreground hover:text-white hover:bg-secondary/50'
                            )}
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>

                {/* 1. Overview Tab */}
                <Tabs.Content value="overview">
                    <OverviewTab
                        activeUsers={ACTIVE_USERS_STATS}
                        newUsers={NEW_USERS_STATS}
                        totalUsers={18542}
                    />
                </Tabs.Content>

                {/* 2. Finance Tab */}
                <Tabs.Content value="finance">
                    <FinanceTab />
                </Tabs.Content>

                {/* 3. Plans Tab */}
                <Tabs.Content value="plans">
                    <PlansTab />
                </Tabs.Content>

                {/* 4. Users Tab */}
                <Tabs.Content value="users" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search users by name, email, or ID..."
                                value={userSearch}
                                onChange={(e) => setUserSearch(e.target.value)}
                                className="input pl-10 w-full md:max-w-md"
                            />
                        </div>
                        <button
                            onClick={() => {
                                const csv = [
                                    'ID,Name,Email,Role,Status,Plan,Engagement',
                                    ...users.map(u => `${u.id},${u.name},${u.email},${u.role},${u.status},${u.plan},${u.engagementScore}`)
                                ].join('\n');
                                const blob = new Blob([csv], { type: 'text/csv' });
                                const url = window.URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = 'users_export.csv';
                                a.click();
                                toast.success('User list exported');
                            }}
                            className="btn-secondary"
                        >
                            <Download className="h-4 w-4 mr-2" /> Export CSV
                        </button>
                    </div>

                    <div className="card overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-secondary/50">
                                <tr>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground w-[200px]">
                                        User Profile
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Psychographics
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Engagement
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Last Active
                                    </th>
                                    <th className="text-right px-4 py-3 text-sm font-medium text-muted-foreground">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-secondary/30">
                                        <td className="px-4 py-3">
                                            <div className="font-medium text-white flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div>{user.name}</div>
                                                    <div className="text-xs text-muted-foreground">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap gap-1">
                                                {user.psychographics.map(tag => (
                                                    <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-secondary rounded border border-border/50 text-muted-foreground">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                                                    <div
                                                        className={clsx("h-full rounded-full",
                                                            user.engagementScore > 80 ? "bg-emerald-500" :
                                                                user.engagementScore > 50 ? "bg-yellow-500" : "bg-red-500"
                                                        )}
                                                        style={{ width: `${user.engagementScore}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs font-mono">{user.engagementScore}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted-foreground">
                                            {user.lastActive}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <DropdownMenu.Root>
                                                <DropdownMenu.Trigger asChild>
                                                    <button className="p-2 hover:bg-secondary rounded-lg">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </button>
                                                </DropdownMenu.Trigger>
                                                <DropdownMenu.Portal>
                                                    <DropdownMenu.Content
                                                        className="min-w-[150px] rounded-xl border border-border bg-card p-1 shadow-lg z-50"
                                                        align="end"
                                                    >
                                                        <DropdownMenu.Item
                                                            onClick={() => handleViewUser(user)}
                                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none text-primary font-medium"
                                                        >
                                                            <Activity className="h-4 w-4" />
                                                            View Insights
                                                        </DropdownMenu.Item>
                                                        <DropdownMenu.Item
                                                            onClick={() => handleChangeRole(user.id)}
                                                            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer hover:bg-secondary outline-none"
                                                        >
                                                            <UserCog className="h-4 w-4" />
                                                            {user.role === 'USER' ? 'Make Admin' : 'Make User'}
                                                        </DropdownMenu.Item>
                                                        <DropdownMenu.Separator className="my-1 h-px bg-border" />
                                                        <DropdownMenu.Item
                                                            onClick={() => handleSuspendUser(user.id)}
                                                            className={clsx(
                                                                "flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer outline-none",
                                                                user.status === 'active'
                                                                    ? "hover:bg-error/10 text-error"
                                                                    : "hover:bg-success/10 text-success"
                                                            )}
                                                        >
                                                            {user.status === 'active' ? (
                                                                <>
                                                                    <Ban className="h-4 w-4" />
                                                                    Suspend User
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <UserCheck className="h-4 w-4" />
                                                                    Reactivate User
                                                                </>
                                                            )}
                                                        </DropdownMenu.Item>
                                                    </DropdownMenu.Content>
                                                </DropdownMenu.Portal>
                                            </DropdownMenu.Root>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Tabs.Content>

                {/* 5. Affiliation Tab */}
                <Tabs.Content value="affiliation">
                    <AffiliatesTab />
                </Tabs.Content>

                {/* 6. Content Tab */}
                <Tabs.Content value="content">
                    <ContentTab />
                </Tabs.Content>

                {/* 7. AI Config Tab */}
                <Tabs.Content value="ai-config" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Governance & Defaults */}
                        <div className="card p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                                    <BrainCircuit className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">AI Model Governance</h2>
                                    <p className="text-sm text-muted-foreground">Configure default models for system tools.</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { tool: 'Study Pack Generator', current: 'Gemini 3.0' },
                                    { tool: 'Flashcards Creator', current: 'DeepSeek V3.2' },
                                    { tool: 'Resource Finder', current: 'Bohrium AI' },
                                    { tool: 'Exam Generator', current: 'GPT 5.1 Thinking' },
                                    { tool: 'Chat Companion', current: 'Grok 4.5 Super' },
                                ].map((config, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl border border-border/50">
                                        <div className="flex items-center gap-3">
                                            <Bot className="w-5 h-5 text-muted-foreground" />
                                            <span className="font-medium">{config.tool}</span>
                                        </div>
                                        <select className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-primary/50 outline-none w-48">
                                            <option>{config.current}</option>
                                            <option>DeepSeek V3.2</option>
                                            <option>Gemini 3.0</option>
                                            <option>GPT 5.1 Thinking</option>
                                            <option>Anthropic Claude 3.5</option>
                                            <option>Z AI</option>
                                            <option>Grok 4.5 Super</option>
                                            <option>Manus</option>
                                            <option>Kimi AI</option>
                                        </select>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Global API Keys */}
                        <div className="card p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-accent-purple/10 text-accent-purple">
                                    <Key className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Global API Vault</h2>
                                    <p className="text-sm text-muted-foreground">Securely manage provider credentials.</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    'DeepSeek API',
                                    'Google Gemini API',
                                    'OpenAI (GPT) API',
                                    'Anthropic (Claude) API',
                                    'X.AI (Grok)',
                                    'Moonshot (Kimi)',
                                    'Minimax (Hailuo)',
                                    'Z.AI API'
                                ].map((provider, idx) => (
                                    <div key={idx} className="grid gap-1.5">
                                        <label className="text-xs font-medium text-muted-foreground ml-1">{provider}</label>
                                        <div className="relative">
                                            <Cpu className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                            <input
                                                type="password"
                                                placeholder={`sk-...${idx}XyZ`}
                                                className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <div className="pt-2 flex justify-end">
                                    <button className="btn-primary" onClick={() => toast.success('API Keys updated')}>
                                        <Save className="w-4 h-4 mr-2" /> Save Configuration
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tabs.Content>

                {/* 8. Audit Logs Tab */}
                <Tabs.Content value="audit-logs">
                    <AuditLogTab />
                </Tabs.Content>

                {/* 9. Settings Tab */}
                <Tabs.Content value="settings">
                    <SettingsTab users={users} setUsers={setUsers} />
                </Tabs.Content>
            </Tabs.Root>

            {/* View User Dialog (Insights) */}
            <Dialog.Root open={viewUserOpen} onOpenChange={setViewUserOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-card border border-border rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
                        {viewingUser && (
                            <div className="space-y-8">
                                {/* Header Profile */}
                                <div className="flex items-start justify-between border-b border-border pb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                                            {viewingUser.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-xl font-bold text-white">{viewingUser.name}</div>
                                            <div className="text-sm text-muted-foreground">{viewingUser.email}</div>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={clsx("badge", viewingUser.role === 'ADMIN' ? "bg-accent-purple/10 text-accent-purple" : "bg-primary/10 text-primary")}>
                                                    {viewingUser.role}
                                                </span>
                                                <span className={clsx("badge", viewingUser.status === 'active' ? "bg-success/10 text-success" : "bg-error/10 text-error")}>
                                                    {viewingUser.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button className="btn-secondary">Close</button>
                                    </Dialog.Close>
                                </div>

                                {/* Key Metrics */}
                                <div className="grid grid-cols-4 gap-4">
                                    <div className="p-4 bg-secondary/20 rounded-xl border border-border/50">
                                        <div className="text-xs text-muted-foreground uppercase mb-1">Engagement</div>
                                        <div className="text-2xl font-bold text-white">{viewingUser.engagementScore}</div>
                                    </div>
                                    <div className="p-4 bg-secondary/20 rounded-xl border border-border/50">
                                        <div className="text-xs text-muted-foreground uppercase mb-1">Last Active</div>
                                        <div className="text-lg font-medium text-white">{viewingUser.lastActive}</div>
                                    </div>
                                    <div className="p-4 bg-secondary/20 rounded-xl border border-border/50">
                                        <div className="text-xs text-muted-foreground uppercase mb-1">Psychographics</div>
                                        <div className="flex flex-wrap gap-1">
                                            {viewingUser.psychographics.map(tag => (
                                                <span key={tag} className="text-[10px] px-1 bg-primary/10 rounded text-primary">{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-4 bg-secondary/20 rounded-xl border border-border/50">
                                        <div className="text-xs text-muted-foreground uppercase mb-1">Plan</div>
                                        <div className="text-lg font-bold text-white uppercase">{viewingUser.plan || 'Free'}</div>
                                    </div>
                                </div>

                                {/* Deep Analytics Placeholder */}
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="card h-64 flex items-center justify-center border-dashed border-2 border-border bg-transparent">
                                        <div className="text-center">
                                            <BarChart3 className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                                            <div className="text-sm text-muted-foreground">Behavioral DNA Chart</div>
                                        </div>
                                    </div>
                                    <div className="card h-64 flex items-center justify-center border-dashed border-2 border-border bg-transparent">
                                        <div className="text-center">
                                            <Activity className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                                            <div className="text-sm text-muted-foreground">Activity Heatmap</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    );
}
