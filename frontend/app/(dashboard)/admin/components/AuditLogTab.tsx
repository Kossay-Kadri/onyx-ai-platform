import { useState } from 'react';
import { Search, Filter, Download, ShieldAlert, UserCog, FileText, Ban, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import clsx from 'clsx';

const MOCK_LOGS = [
    { id: 1, admin: 'Alice Johnson', action: 'Changed User Role', target: 'Bob Smith', detail: 'Promoted to Admin', module: 'Users', ip: '192.168.1.4', date: '2023-11-08 14:30', severity: 'high' },
    { id: 2, admin: 'Alice Johnson', action: 'System Config', target: 'Settings', detail: 'Enabled Maintenance Mode', module: 'Settings', ip: '192.168.1.4', date: '2023-11-08 10:15', severity: 'critical' },
    { id: 3, admin: 'System', action: 'Auto-Flag', target: 'Exam #402', detail: 'Flagged for keyword violation', module: 'Content', ip: '127.0.0.1', date: '2023-11-08 09:00', severity: 'medium' },
    { id: 4, admin: 'Sarah Connor', action: 'Approved Affiliate', target: 'Tech Bloggers Inc', detail: 'Approved application #102', module: 'Affiliates', ip: '10.0.0.25', date: '2023-11-07 16:45', severity: 'low' },
    { id: 5, admin: 'Alice Johnson', action: 'Deleted User', target: 'Spam Bot 3000', detail: 'Permanently removed account', module: 'Users', ip: '192.168.1.4', date: '2023-11-07 11:20', severity: 'high' },
    { id: 6, admin: 'Sarah Connor', action: 'Updated Plan', target: 'Scholar Pro', detail: 'Changed price to $19.99', module: 'Plans', ip: '10.0.0.25', date: '2023-11-06 09:30', severity: 'medium' },
];

export default function AuditLogTab() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterModule, setFilterModule] = useState('all');

    const filteredLogs = MOCK_LOGS.filter(log => {
        const matchesSearch =
            log.admin.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.action.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterModule === 'all' || log.module === filterModule;
        return matchesSearch && matchesFilter;
    });

    const handleExport = () => {
        const headers = ['Date', 'Admin', 'Action', 'Target', 'Detail', 'Module', 'IP', 'Severity'];
        const csvContent = [
            headers.join(','),
            ...filteredLogs.map(log =>
                [log.date, log.admin, log.action, log.target, log.detail, log.module, log.ip, log.severity].join(',')
            )
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();

        toast.success(`Exported ${filteredLogs.length} audit logs`);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header / Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">System Audit Logs</h2>
                    <p className="text-muted-foreground">Track administrative actions and system events.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input pl-10 w-full"
                        />
                    </div>
                    <select
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50"
                        value={filterModule}
                        onChange={(e) => setFilterModule(e.target.value)}
                    >
                        <option value="all">All Modules</option>
                        <option value="Users">Users</option>
                        <option value="Settings">Settings</option>
                        <option value="Content">Content</option>
                        <option value="Plans">Plans</option>
                    </select>
                    <button onClick={handleExport} className="btn-secondary">
                        <Download className="h-4 w-4 mr-2" /> Export
                    </button>
                </div>
            </div>

            {/* Logs Table */}
            <div className="card overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-secondary/50 border-b border-border">
                        <tr>
                            <th className="px-4 py-3 text-sm font-medium text-muted-foreground">Event</th>
                            <th className="px-4 py-3 text-sm font-medium text-muted-foreground">User / IP</th>
                            <th className="px-4 py-3 text-sm font-medium text-muted-foreground">Details</th>
                            <th className="px-4 py-3 text-sm font-medium text-muted-foreground text-right">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-secondary/20 transition-colors">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className={clsx("p-2 rounded-lg",
                                            log.severity === 'critical' ? "bg-red-500/20 text-red-500" :
                                                log.severity === 'high' ? "bg-orange-500/20 text-orange-500" :
                                                    log.severity === 'medium' ? "bg-yellow-500/20 text-yellow-500" :
                                                        "bg-blue-500/20 text-blue-500"
                                        )}>
                                            {log.severity === 'critical' ? <ShieldAlert className="w-4 h-4" /> :
                                                log.module === 'Users' ? <UserCog className="w-4 h-4" /> :
                                                    log.module === 'Settings' ? <CheckCircle className="w-4 h-4" /> :
                                                        <FileText className="w-4 h-4" />
                                            }
                                        </div>
                                        <div>
                                            <div className="font-medium text-white">{log.action}</div>
                                            <div className="text-xs text-muted-foreground capitalize">{log.module} • {log.severity}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold">
                                            {log.admin.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-sm text-white">{log.admin}</div>
                                            <div className="text-xs text-muted-foreground font-mono">{log.ip}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <div>
                                        <span className="text-sm text-white">{log.detail}</span>
                                        <div className="text-xs text-muted-foreground">Target: <span className="text-primary/80">{log.target}</span></div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                                        <Clock className="w-3 h-3" /> {log.date}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredLogs.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                        No logs found matching your filters.
                    </div>
                )}
            </div>
        </div>
    );
}
