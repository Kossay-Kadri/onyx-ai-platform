'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import {
    Sparkles,
    Home,
    BookOpen,
    Palette,
    History,
    FolderKanban,
    Settings,
    LogOut,
    User,
    Microscope
} from 'lucide-react';
import { clsx } from 'clsx';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Study', href: '/study', icon: BookOpen },
    { name: 'Studio', href: '/builder', icon: Palette },
    { name: 'Researcher', href: '/researcher', icon: Microscope },
    { name: 'History', href: '/history', icon: History },
    { name: 'Projects', href: '/projects', icon: FolderKanban },
];

export function HomeNavbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/40 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center transition-transform group-hover:scale-110">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text">Onyx AI</span>
                    </Link>

                    {/* Desktop Navigation (Logged In) */}
                    {user && (
                        <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors tooltip-trigger relative group/icon"
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-popover text-popover-foreground px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
                                        {item.name}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            <DropdownMenu.Root>
                                <DropdownMenu.Trigger asChild>
                                    <button className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full hover:bg-secondary/50 transition-colors border border-transparent hover:border-border outline-none">
                                        <div className="text-right hidden sm:block">
                                            <p className="text-sm font-medium text-foreground">{user.profile?.name || 'Student'}</p>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                                            {user.profile?.avatar ? (
                                                <img src={user.profile.avatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
                                            ) : (
                                                <User className="w-4 h-4 text-primary" />
                                            )}
                                        </div>
                                    </button>
                                </DropdownMenu.Trigger>

                                <DropdownMenu.Portal>
                                    <DropdownMenu.Content className="z-50 min-w-[200px] bg-popover text-popover-foreground rounded-xl shadow-xl p-2 border border-border animate-in fade-in zoom-in-95 data-[side=bottom]:slide-in-from-top-2" sideOffset={5}>
                                        <DropdownMenu.Label className="text-xs font-semibold text-muted-foreground px-2 py-1.5 mb-1">
                                            My Account
                                        </DropdownMenu.Label>
                                        <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm rounded-lg hover:bg-primary/10 hover:text-primary cursor-pointer outline-none">
                                            <User className="w-4 h-4" /> Profile
                                        </DropdownMenu.Item>
                                        <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm rounded-lg hover:bg-primary/10 hover:text-primary cursor-pointer outline-none">
                                            <Settings className="w-4 h-4" /> Settings
                                        </DropdownMenu.Item>
                                        <DropdownMenu.Separator className="h-px bg-border my-1" />
                                        <DropdownMenu.Item onSelect={logout} className="flex items-center gap-2 px-2 py-2 text-sm rounded-lg hover:bg-red-500/10 hover:text-red-500 cursor-pointer outline-none text-red-500">
                                            <LogOut className="w-4 h-4" /> Sign Out
                                        </DropdownMenu.Item>
                                    </DropdownMenu.Content>
                                </DropdownMenu.Portal>
                            </DropdownMenu.Root>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="btn-ghost text-sm"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    className="btn-primary text-sm px-4 py-2"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
