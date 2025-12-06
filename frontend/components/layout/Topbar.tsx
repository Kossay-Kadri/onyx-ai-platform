'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { clsx } from 'clsx';
import {
    Bell,
    ChevronDown,
    User,
    Settings,
    CreditCard,
    LogOut,
    Shield,
    CheckCircle2,
    Info
} from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Avatar from '@radix-ui/react-avatar';
import * as Popover from '@radix-ui/react-popover';

interface TopbarProps {
    user?: {
        name: string;
        email: string;
        avatar?: string;
    };
    isSidebarCollapsed: boolean;
}

// Mock Notifications
const MOCK_NOTIFICATIONS = [
    { id: 1, title: "Welcome to Onyx AI", message: "Get started by creating your first project.", time: "2m ago", read: false, type: 'info' },
    { id: 2, title: "Profile Updated", message: "Your profile changes have been saved.", time: "1h ago", read: true, type: 'success' },
    { id: 3, title: "New Feature", message: "Try the new CV Builder templates.", time: "1d ago", read: true, type: 'info' }
];

export function Topbar({ user, isSidebarCollapsed }: TopbarProps) {
    const router = useRouter();
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleLogout = () => {
        localStorage.removeItem('token');
        toast.success('Logged out successfully');
        router.push('/login');
    };

    const markAsRead = (id: number) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        toast.success('All notifications marked as read', { duration: 1500 });
    };

    return (
        <header
            className={clsx(
                "fixed top-0 right-0 z-[90] h-16 border-b border-border bg-card/80 backdrop-blur-xl transition-all duration-300 ease-in-out",
                isSidebarCollapsed ? "left-20" : "left-64"
            )}
        >
            <div className="flex h-full items-center justify-between px-6">
                {/* Page title area - will be filled by page content */}
                <div />

                {/* Right side */}
                <div className="flex items-center gap-4">

                    {/* Admin Panel Button (Moved from Sidebar) */}
                    <Link href="/admin">
                        <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium">
                            <Shield className="h-4 w-4" />
                            <span>Admin Panel</span>
                        </button>
                    </Link>

                    {/* Notifications */}
                    <Popover.Root>
                        <Popover.Trigger asChild>
                            <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors outline-none group">
                                <Bell className={clsx("h-5 w-5 transition-colors", unreadCount > 0 ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-error ring-2 ring-card animate-pulse" />
                                )}
                            </button>
                        </Popover.Trigger>
                        <Popover.Portal>
                            <Popover.Content className="z-50 w-80 rounded-xl border border-border bg-card shadow-xl p-0 animate-in fade-in zoom-in-95 duration-200 mr-4" align="end" sideOffset={5}>
                                <div className="flex items-center justify-between p-4 border-b border-border bg-secondary/30">
                                    <h3 className="font-semibold text-sm">Notifications</h3>
                                    {unreadCount > 0 && (
                                        <button onClick={markAllRead} className="text-xs text-primary hover:text-primary/80 transition-colors">
                                            Mark all read
                                        </button>
                                    )}
                                </div>
                                <div className="max-h-[350px] overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="p-8 text-center text-muted-foreground text-sm">
                                            No notifications
                                        </div>
                                    ) : (
                                        <div className="divide-y divide-border">
                                            {notifications.map(notification => (
                                                <div
                                                    key={notification.id}
                                                    className={clsx(
                                                        "p-4 hover:bg-secondary/50 transition-colors cursor-pointer relative",
                                                        notification.read ? "opacity-60 grayscale-[0.5]" : "bg-primary/5"
                                                    )}
                                                    onClick={() => markAsRead(notification.id)}
                                                >
                                                    {!notification.read && (
                                                        <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-error" />
                                                    )}
                                                    <div className="flex gap-3">
                                                        <div className={clsx("mt-1 shrink-0 p-1.5 rounded-full", notification.type === 'success' ? "bg-success/10 text-success" : "bg-blue-500/10 text-blue-500")}>
                                                            {notification.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <Info className="h-4 w-4" />}
                                                        </div>
                                                        <div>
                                                            <p className={clsx("text-sm font-medium mb-1", notification.read ? "text-muted-foreground" : "text-foreground")}>
                                                                {notification.title}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground mb-1.5 leading-relaxed">
                                                                {notification.message}
                                                            </p>
                                                            <span className="text-[10px] text-muted-foreground/70 font-mono">
                                                                {notification.time}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </Popover.Content>
                        </Popover.Portal>
                    </Popover.Root>

                    {/* User dropdown */}
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                            <button className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-secondary transition-colors outline-none group">
                                <Avatar.Root className="h-8 w-8 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-border transition-all">
                                    <Avatar.Image
                                        src={user?.avatar}
                                        alt={user?.name || 'User'}
                                        className="h-full w-full object-cover"
                                    />
                                    <Avatar.Fallback className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary to-accent-purple text-white text-sm font-medium">
                                        {user?.name?.charAt(0).toUpperCase() || 'D'}
                                    </Avatar.Fallback>
                                </Avatar.Root>
                                <div className="hidden sm:block text-left">
                                    <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                        {user?.name || 'Demo Student'}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {user?.email || 'demo@onyx-ai.com'}
                                    </div>
                                </div>
                                <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                            </button>
                        </DropdownMenu.Trigger>

                        <DropdownMenu.Portal>
                            <DropdownMenu.Content
                                className="min-w-[200px] rounded-xl border border-border bg-card p-2 shadow-lg animate-in"
                                align="end"
                                sideOffset={8}
                            >
                                <DropdownMenu.Item asChild>
                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-secondary cursor-pointer"
                                    >
                                        <User className="h-4 w-4" />
                                        <span>Profile</span>
                                    </Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item asChild>
                                    <Link
                                        href="/settings"
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-secondary cursor-pointer"
                                    >
                                        <Settings className="h-4 w-4" />
                                        <span>Settings</span>
                                    </Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item asChild>
                                    <Link
                                        href="/billing"
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-secondary cursor-pointer"
                                    >
                                        <CreditCard className="h-4 w-4" />
                                        <span>Billing</span>
                                    </Link>
                                </DropdownMenu.Item>

                                <DropdownMenu.Separator className="my-2 h-px bg-border" />

                                <DropdownMenu.Item
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-error/10 text-error cursor-pointer"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Logout</span>
                                </DropdownMenu.Item>
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                </div>
            </div>
        </header>
    );
}
