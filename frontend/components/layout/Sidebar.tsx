'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import {
    Home,
    BookOpen,
    Hammer,
    History,
    FolderKanban,
    Users,
    Settings,
    Sparkles,
    LogOut,
    ChevronLeft,
    Menu,
    Moon,
    Sun,
    Globe,
    Palette,
    Microscope,
} from 'lucide-react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { useTheme } from 'next-themes';
import { useState, useEffect } from 'react';

const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Study', href: '/study', icon: BookOpen },
    { name: 'Studio', href: '/builder', icon: Palette },
    { name: 'Researcher', href: '/researcher', icon: Microscope },
    { name: 'User History', href: '/history', icon: History },
    { name: 'My Projects', href: '/projects', icon: FolderKanban },
];

const adminNavigation = [
    { name: 'Admin Panel', href: '/admin', icon: Settings },
];

interface SidebarProps {
    isAdmin?: boolean;
    isCollapsed: boolean;
    onToggle: () => void;
}

export function Sidebar({ isAdmin = false, isCollapsed, onToggle }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [language, setLanguage] = useState('English');

    // Wait for mount to avoid hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        toast.success('Logged out successfully');
        router.push('/login');
    };

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const NavItem = ({ item, isActive }: { item: any, isActive: boolean }) => {
        if (isCollapsed) {
            return (
                <Tooltip.Root delayDuration={0}>
                    <Tooltip.Trigger asChild>
                        <Link
                            href={item.href}
                            className={clsx(
                                isActive ? 'nav-item-active' : 'nav-item',
                                "justify-center px-0 w-10 mx-auto"
                            )}
                        >
                            <item.icon className="h-5 w-5 shrink-0" />
                        </Link>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                        <Tooltip.Content
                            side="right"
                            className="z-50 rounded-md bg-popover px-2 py-1 text-sm text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-200 border border-border ml-2"
                        >
                            {item.name}
                            <Tooltip.Arrow className="fill-popover" />
                        </Tooltip.Content>
                    </Tooltip.Portal>
                </Tooltip.Root>
            );
        }
        return (
            <Link
                href={item.href}
                className={clsx(
                    isActive ? 'nav-item-active' : 'nav-item'
                )}
            >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="whitespace-nowrap">{item.name}</span>
            </Link>
        );
    };

    return (
        <Tooltip.Provider delayDuration={0}>
            <aside
                className={clsx(
                    "fixed left-0 top-0 z-[100] h-screen border-r border-border bg-card/80 backdrop-blur-xl transition-all duration-300 ease-in-out flex flex-col",
                    isCollapsed ? "w-20" : "w-64"
                )}
            >
                {/* Logo Area */}
                <div className={clsx("flex h-16 items-center shrink-0 border-b border-border transition-all duration-300", isCollapsed ? "justify-center px-0" : "px-6 gap-2")}>
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center shrink-0">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        {!isCollapsed && (
                            <span className="text-xl font-bold gradient-text whitespace-nowrap animate-in fade-in duration-200">
                                Onyx AI
                            </span>
                        )}
                    </Link>
                </div>

                {/* Toggle Button */}
                <div className="px-3 py-2 shrink-0">
                    <button
                        onClick={onToggle}
                        className={clsx(
                            "nav-item w-full text-muted-foreground hover:bg-secondary/50 transition-all",
                            isCollapsed ? "justify-center px-0" : ""
                        )}
                    >
                        {isCollapsed ? (
                            <Menu className="h-5 w-5 shrink-0" />
                        ) : (
                            <>
                                <ChevronLeft className="h-5 w-5 shrink-0" />
                                <span className="whitespace-nowrap">Collapse Sidebar</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-3 py-2 scrollbar-thin overflow-y-auto overflow-x-hidden">
                    {!isCollapsed && (
                        <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground animate-in fade-in duration-200">
                            Main
                        </div>
                    )}

                    {navigation.map((item) => (
                        <NavItem key={item.name} item={item} isActive={pathname === item.href} />
                    ))}

                    <div className="my-2 border-t border-border/50" />

                    {/* Admin Navigation Removed as per request - accessible via Header only */}


                    {/* Community link - Custom Handling */}
                    {isCollapsed ? (
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <a
                                    href="https://discord.gg/onyx-ai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="nav-item justify-center px-0"
                                >
                                    <Users className="h-5 w-5 shrink-0" />
                                </a>
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                                <Tooltip.Content side="right" className="z-50 rounded-md bg-popover px-2 py-1 text-sm text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-200 border border-border ml-2">
                                    Community
                                    <Tooltip.Arrow className="fill-popover" />
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    ) : (
                        <a
                            href="https://discord.gg/onyx-ai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-item"
                        >
                            <Users className="h-5 w-5 shrink-0" />
                            <span>Community</span>
                            <span className="ml-auto text-xs text-muted-foreground">↗</span>
                        </a>
                    )}
                </nav>

                {/* Theme & Language Controls */}
                <div className="border-t border-border p-3 space-y-2 shrink-0">
                    {/* Theme Toggle */}
                    {isCollapsed ? (
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <button
                                    onClick={toggleTheme}
                                    className="nav-item w-full justify-center px-0"
                                >
                                    {mounted && theme === 'dark' ? <Moon className="h-5 w-5 shrink-0" /> : <Sun className="h-5 w-5 shrink-0" />}
                                </button>
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                                <Tooltip.Content side="right" className="z-50 rounded-md bg-popover px-2 py-1 text-sm text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-200 ml-2">
                                    Switch Theme
                                    <Tooltip.Arrow className="fill-popover" />
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    ) : (
                        <button
                            onClick={toggleTheme}
                            className="nav-item w-full"
                        >
                            {mounted && theme === 'dark' ? <Moon className="h-5 w-5 shrink-0" /> : <Sun className="h-5 w-5 shrink-0" />}
                            <span>{mounted && theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                        </button>
                    )}

                    {/* Language Selector */}
                    {isCollapsed ? (
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <button className="nav-item w-full justify-center px-0">
                                    <Globe className="h-5 w-5 shrink-0" />
                                </button>
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                                <Tooltip.Content side="right" className="z-50 rounded-md bg-popover px-2 py-1 text-sm text-popover-foreground shadow-md animate-in fade-in zoom-in-95 duration-200 ml-2">
                                    Language: {language}
                                    <Tooltip.Arrow className="fill-popover" />
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    ) : (
                        <div className="nav-item w-full justify-between group relative cursor-pointer">
                            <div className="flex items-center gap-3">
                                <Globe className="h-5 w-5 shrink-0" />
                                <span>Language</span>
                            </div>
                            <span className="text-xs bg-secondary px-2 py-0.5 rounded text-muted-foreground">{language}</span>
                            <div className="absolute bottom-full left-0 w-48 mb-1 hidden group-hover:block bg-popover border border-border rounded-md shadow-lg overflow-hidden py-1 max-h-60 overflow-y-auto z-50">
                                {['English', 'French', 'Arabic', 'German', 'Spanish', 'Italian', 'Russian', 'Chinese', 'Japanese', 'Korean', 'Portuguese', 'Hindi', 'Turkish'].map((lang) => (
                                    <div
                                        key={lang}
                                        className="px-3 py-1.5 hover:bg-secondary cursor-pointer text-sm"
                                        onClick={() => setLanguage(lang)}
                                    >
                                        {lang}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Logout section */}
                <div className="border-t border-border p-3 shrink-0">
                    {isCollapsed ? (
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <button
                                    onClick={handleLogout}
                                    className="nav-item w-full justify-center px-0 text-error hover:text-error hover:bg-error/10"
                                >
                                    <LogOut className="h-5 w-5 shrink-0" />
                                </button>
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                                <Tooltip.Content side="right" className="z-50 rounded-md bg-destructive px-2 py-1 text-sm text-destructive-foreground shadow-md animate-in fade-in zoom-in-95 duration-200 ml-2">
                                    Logout
                                    <Tooltip.Arrow className="fill-destructive" />
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="nav-item w-full text-error hover:text-error hover:bg-error/10"
                        >
                            <LogOut className="h-5 w-5 shrink-0" />
                            <span>Logout</span>
                        </button>
                    )}
                </div>
            </aside>
        </Tooltip.Provider >
    );
}
