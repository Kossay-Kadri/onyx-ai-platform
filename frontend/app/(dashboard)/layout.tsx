'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';

import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { HistoryProvider } from '@/lib/history-context';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isFullWidthPage = pathname === '/researcher';

    // In production, get user from session
    const user = {
        name: 'Demo Student',
        email: 'demo@onyx-ai.com',
        avatar: undefined,
    };

    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    return (
        <HistoryProvider>
            <div className="min-h-screen bg-background transition-colors duration-300">
                <Sidebar
                    isAdmin={true}
                    isCollapsed={isSidebarCollapsed}
                    onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                />
                <Topbar user={user} isSidebarCollapsed={isSidebarCollapsed} />
                <main
                    className={clsx(
                        "pt-16 transition-all duration-300 ease-in-out",
                        isSidebarCollapsed ? "pl-20" : "pl-64"
                    )}
                >
                    <div className={clsx(isFullWidthPage ? "p-0" : "p-6")}>{children}</div>
                </main>
            </div>
        </HistoryProvider>
    );
}
