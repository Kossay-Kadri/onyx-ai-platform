import { Wallet, Users, CheckCircle, XCircle, Clock, Search, ArrowUpRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { toast } from 'sonner';

const MOCK_APPLICATIONS = [
    { id: 1, name: 'Sarah Connor', email: 'sarah@skynet.com', audience: 'Tech Students', size: '50k+', status: 'pending', date: '2023-11-01' },
    { id: 2, name: 'John Wick', email: 'john@continental.com', audience: 'Professional Assassins', size: '1M+', status: 'approved', date: '2023-10-15' },
    { id: 3, name: 'Walter White', email: 'heisenberg@meth.com', audience: 'Chemistry Teachers', size: '100k', status: 'rejected', date: '2023-10-20' },
];

const PAYOUTS = [
    { id: 'PO-1024', affiliate: 'John Wick', amount: 1540.50, status: 'processed', date: 'Nov 01, 2023' },
    { id: 'PO-1025', affiliate: 'StudyMaster 9000', amount: 340.00, status: 'pending', date: 'Nov 05, 2023' },
];

export default function AffiliatesTab() {
    const [applications, setApplications] = useState(MOCK_APPLICATIONS);
    const [commission, setCommission] = useState(20);
    const [cookieDays, setCookieDays] = useState(30);
    const [autoApprove, setAutoApprove] = useState(false);

    const handleAction = (id: number, status: string) => {
        setApplications(apps => apps.map(app => app.id === id ? { ...app, status } : app));
        toast.success(`Application ${status} successfully`);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Affiliate Program Overview */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="card p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                            <Users className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded">ACTIVE</span>
                    </div>
                    <div className="text-2xl font-black text-white">142</div>
                    <div className="text-sm text-muted-foreground">Active Affiliates</div>
                </div>
                <div className="card p-6 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                            <Wallet className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded">THIS MONTH</span>
                    </div>
                    <div className="text-2xl font-black text-white">$4,250.00</div>
                    <div className="text-sm text-muted-foreground">Commissions Paid</div>
                </div>
                <div className="card p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/20">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                            <Clock className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold bg-amber-500/10 text-amber-400 px-2 py-1 rounded">ACTION NEEDED</span>
                    </div>
                    <div className="text-2xl font-black text-white">{applications.filter(a => a.status === 'pending').length}</div>
                    <div className="text-sm text-muted-foreground">Pending Applications</div>
                </div>
            </div>

            {/* Pending Applications Table */}
            <div className="card">
                <div className="p-6 border-b border-border flex justify-between items-center">
                    <div>
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-primary" /> Affiliate Applications
                        </h3>
                        <p className="text-sm text-muted-foreground">Strict vetting process for all partnerships.</p>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input type="text" placeholder="Search applicants..." className="pl-9 pr-4 py-2 bg-secondary/50 border border-border rounded-lg text-sm w-64 focus:ring-2 focus:ring-primary/50 outline-none" />
                    </div>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-secondary/50 text-xs uppercase text-muted-foreground font-semibold">
                        <tr>
                            <th className="px-6 py-4">Applicant</th>
                            <th className="px-6 py-4">Audience</th>
                            <th className="px-6 py-4">Est. Reach</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {applications.map((app) => (
                            <tr key={app.id} className="hover:bg-secondary/20 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="font-medium text-white">{app.name}</div>
                                    <div className="text-xs text-muted-foreground">{app.email}</div>
                                </td>
                                <td className="px-6 py-4 text-sm">{app.audience}</td>
                                <td className="px-6 py-4 text-sm font-mono">{app.size}</td>
                                <td className="px-6 py-4 text-sm text-muted-foreground">{app.date}</td>
                                <td className="px-6 py-4">
                                    <span className={clsx(
                                        "px-2 py-1 rounded-full text-xs font-bold uppercase",
                                        app.status === 'pending' ? "bg-yellow-500/10 text-yellow-500" :
                                            app.status === 'approved' ? "bg-emerald-500/10 text-emerald-500" :
                                                "bg-red-500/10 text-red-500"
                                    )}>
                                        {app.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    {app.status === 'pending' && (
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => handleAction(app.id, 'approved')} className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-colors" title="Approve">
                                                <CheckCircle className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleAction(app.id, 'rejected')} className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors" title="Reject">
                                                <XCircle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Payouts & Settings */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="card p-6">
                    <h3 className="font-bold mb-4 flex items-center gap-2 text-white">
                        <Wallet className="w-5 h-5 text-emerald-400" /> Recent Payouts
                    </h3>
                    <div className="space-y-4">
                        {PAYOUTS.map((payout, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground">
                                        {payout.affiliate.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm text-white">{payout.affiliate}</div>
                                        <div className="text-xs text-muted-foreground">{payout.id} • {payout.date}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-mono font-bold text-white">${payout.amount.toFixed(2)}</div>
                                    <div className={clsx("text-[10px] font-bold uppercase", payout.status === 'processed' ? "text-emerald-500" : "text-yellow-500")}>
                                        {payout.status}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-2 text-sm text-muted-foreground hover:text-primary transition-colors border border-dashed border-border rounded-lg mt-2">
                            View All Eras
                        </button>
                    </div>
                </div>

                <div className="card p-6 border-l-4 border-l-primary">
                    <h3 className="font-bold mb-4 flex items-center gap-2 text-white">
                        <AlertCircle className="w-5 h-5 text-primary" /> Commission Structure
                    </h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-medium text-muted-foreground">Base Commission</label>
                                <div className="mt-1 relative">
                                    <input
                                        type="number"
                                        value={commission}
                                        onChange={(e) => setCommission(Number(e.target.value))}
                                        className="input pr-8"
                                    />
                                    <span className="absolute right-3 top-2 text-sm text-muted-foreground">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted-foreground">Cookie Duration</label>
                                <div className="mt-1 relative">
                                    <input
                                        type="number"
                                        value={cookieDays}
                                        onChange={(e) => setCookieDays(Number(e.target.value))}
                                        className="input pr-12"
                                    />
                                    <span className="absolute right-3 top-2 text-sm text-muted-foreground">Days</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
                            <span className="font-bold text-primary">Pro Tip:</span> Increasing base commission to 25% during Q4 can boost affiliate activity by 40%.
                        </div>
                        <div className="flex items-center justify-between pt-2">
                            <span className="text-sm font-medium text-white">Auto-Approve Verified Influencers</span>
                            <button
                                onClick={() => setAutoApprove(!autoApprove)}
                                className={clsx(
                                    "w-10 h-6 rounded-full relative transition-colors duration-200",
                                    autoApprove ? "bg-primary" : "bg-secondary"
                                )}
                            >
                                <div className={clsx(
                                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-200",
                                    autoApprove ? "left-5" : "left-1"
                                )} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
