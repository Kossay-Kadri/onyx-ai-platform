import { Users, UserCheck, TrendingUp, Activity, Cpu, Zap, Server, FileText, BrainCircuit, Clock } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, BarChart, Bar } from 'recharts';

const SYSTEM_HEALTH = {
    cpu: 45,
    memory: 62,
    latency: 124,
    status: 'operational'
};

const STUDY_ACTIVITY = [
    { day: 'Mon', packs: 145, quizzes: 89 },
    { day: 'Tue', packs: 230, quizzes: 156 },
    { day: 'Wed', packs: 180, quizzes: 124 },
    { day: 'Thu', packs: 290, quizzes: 210 },
    { day: 'Fri', packs: 250, quizzes: 180 },
    { day: 'Sat', packs: 120, quizzes: 90 },
    { day: 'Sun', packs: 95, quizzes: 60 },
];

const AI_USAGE_TREND = [
    { time: '00:00', tokens: 1200 },
    { time: '04:00', tokens: 800 },
    { time: '08:00', tokens: 4500 },
    { time: '12:00', tokens: 8900 },
    { time: '16:00', tokens: 7200 },
    { time: '20:00', tokens: 5600 },
    { time: '23:59', tokens: 2100 },
];

export default function OverviewTab({ activeUsers, newUsers, totalUsers }: any) {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Quick Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="card p-4 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Users className="w-16 h-16 text-primary" />
                    </div>
                    <div>
                        <div className="text-sm text-muted-foreground mb-1">Total Users</div>
                        <div className="text-2xl font-black text-white">{totalUsers.toLocaleString()}</div>
                        <div className="flex items-center gap-1 text-xs text-emerald-400 mt-2">
                            <TrendingUp className="w-3 h-3" /> +12% this month
                        </div>
                    </div>
                </div>
                <div className="card p-4 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <UserCheck className="w-16 h-16 text-accent-purple" />
                    </div>
                    <div>
                        <div className="text-sm text-muted-foreground mb-1">Subscriptions</div>
                        <div className="text-2xl font-black text-white">842</div>
                        <div className="flex items-center gap-1 text-xs text-emerald-400 mt-2">
                            <TrendingUp className="w-3 h-3" /> +5% this week
                        </div>
                    </div>
                </div>
                <div className="card p-4 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Activity className="w-16 h-16 text-accent-amber" />
                    </div>
                    <div>
                        <div className="text-sm text-muted-foreground mb-1">Active Now</div>
                        <div className="text-2xl font-black text-white">124</div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live
                        </div>
                    </div>
                </div>
                <div className="card p-4 relative overflow-hidden group border-emerald-500/20 bg-emerald-500/5">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Server className="w-16 h-16 text-emerald-400" />
                    </div>
                    <div>
                        <div className="text-sm text-emerald-400/80 mb-1">System Health</div>
                        <div className="text-2xl font-black text-emerald-400">99.9%</div>
                        <div className="flex items-center gap-2 text-xs text-emerald-400/60 mt-2">
                            <span>Lat: {SYSTEM_HEALTH.latency}ms</span> • <span>CPU: {SYSTEM_HEALTH.cpu}%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column: Charts & Activity */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Activity Chart */}
                    <div className="card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-indigo-400" /> Study Content Generation
                            </h3>
                            <select className="bg-secondary/30 border border-border rounded-md text-sm px-2 py-1 outline-none text-muted-foreground">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={STUDY_ACTIVITY}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <XAxis dataKey="day" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#ffffff05' }}
                                        contentStyle={{ backgroundColor: '#18181b', borderColor: '#333', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Bar dataKey="packs" name="Study Packs" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="quizzes" name="Quizzes" fill="#a855f7" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* AI Usage */}
                    <div className="card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <BrainCircuit className="w-5 h-5 text-pink-500" /> AI Token Usage
                            </h3>
                            <div className="flex items-center gap-2 text-sm">
                                <span className="flex items-center gap-1 text-muted-foreground"><Zap className="w-3 h-3 text-yellow-500" /> Live</span>
                            </div>
                        </div>
                        <div className="h-[200px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={AI_USAGE_TREND}>
                                    <defs>
                                        <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <XAxis dataKey="time" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#333', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                                    <Area type="monotone" dataKey="tokens" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorTokens)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Right Column: User Stats & System Info */}
                <div className="space-y-6">
                    {/* User Growth Split (Compact) */}
                    <div className="space-y-4">
                        <div className="card p-5 bg-gradient-to-br from-card to-secondary/10">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 flex items-center gap-2">
                                <Users className="w-4 h-4 text-primary" /> User Growth
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { label: 'Today', value: newUsers.yesterday, change: '+12%' },
                                    { label: 'This Week', value: newUsers.last7days, change: '+18%' },
                                    { label: 'This Month', value: activeUsers.last30days, change: '+22%' }
                                ].map((stat, i) => (
                                    <div key={i} className="flex items-center justify-between p-2 rounded bg-background/50 text-sm">
                                        <span className="text-muted-foreground">{stat.label}</span>
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono font-bold text-white">{stat.value.toLocaleString()}</span>
                                            <span className="text-xs text-emerald-400 font-medium">{stat.change}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions / System Load */}
                    <div className="card p-5">
                        <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-orange-500" /> System Load
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-muted-foreground">CPU Usage</span>
                                    <span className="text-white font-mono">{SYSTEM_HEALTH.cpu}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-orange-500 w-[45%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-muted-foreground">Memory</span>
                                    <span className="text-white font-mono">{SYSTEM_HEALTH.memory}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[62%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-muted-foreground">API Latency</span>
                                    <span className="text-emerald-400 font-mono">{SYSTEM_HEALTH.latency}ms</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[20%]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Events (Mock) */}
                    <div className="card p-5">
                        <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400" /> Recent Activity
                        </h3>
                        <div className="space-y-4">
                            {[
                                { action: 'New Subscription', user: 'alex_m', time: '2m ago', icon: Zap, color: 'text-yellow-500' },
                                { action: 'Study Pack Created', user: 'sarah.j', time: '5m ago', icon: FileText, color: 'text-indigo-500' },
                                { action: 'System Backup', user: 'System', time: '1h ago', icon: Server, color: 'text-emerald-500' },
                                { action: 'User Sign up', user: 'mike_22', time: '1h ago', icon: Users, color: 'text-blue-500' },
                            ].map((event, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm">
                                    <div className={`p-1.5 rounded bg-secondary/50 ${event.color}`}>
                                        <event.icon className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <div className="text-white font-medium text-xs">{event.action}</div>
                                        <div className="text-muted-foreground text-[10px]">{event.user} • {event.time}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
