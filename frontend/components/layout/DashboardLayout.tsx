import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface DashboardLayoutProps {
    children: React.ReactNode;
    isAdmin?: boolean;
    user?: {
        name: string;
        email: string;
        avatar?: string;
    };
}

export function DashboardLayout({
    children,
    isAdmin = false,
    user,
}: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-onyx-950">
            <Sidebar isAdmin={isAdmin} />
            <Topbar user={user} />
            <main className="pl-64 pt-16">
                <div className="p-6">{children}</div>
            </main>
        </div>
    );
}
