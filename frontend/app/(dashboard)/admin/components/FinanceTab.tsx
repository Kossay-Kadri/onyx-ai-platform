import { DollarSign, TrendingUp, CreditCard, Activity, Zap, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, PieChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell, PieChart as RechartsPieChart, Pie } from 'recharts';

const FINANCIAL_DATA = {
    revenue: {
        total: 12450.00,
        sources: [
            { name: 'Subscriptions', value: 10500, color: '#10b981' }, // Emerald
            { name: 'Token Credits', value: 1200, color: '#3b82f6' }, // Blue
            { name: 'Enterprise Add-ons', value: 750, color: '#8b5cf6' } // Violet
        ],
        history: [
            { month: 'Jul', value: 8500 },
            { month: 'Aug', value: 9200 },
            { month: 'Sep', value: 10100 },
            { month: 'Oct', value: 11500 },
            { month: 'Nov', value: 12450 }
        ]
    },
    expenses: {
        total: 3840.50,
        breakdown: [
            { name: 'AI Model API Costs', value: 2450.50, color: '#ef4444' }, // Red
            { name: 'Cloud Infrastructure', value: 850.00, color: '#f97316' }, // Orange
            { name: 'Database & Storage', value: 340.00, color: '#eab308' }, // Yellow
            { name: '3rd Party Services', value: 200.00, color: '#64748b' } // Slate
        ]
    }
};

const ANALYTICS_DATA = [
    { date: 'Nov 01', views: 1200, subscriptions: 5, free: 15, pro: 4, team: 1 },
    { date: 'Nov 02', views: 1350, subscriptions: 7, free: 18, pro: 5, team: 2 },
    { date: 'Nov 03', views: 1100, subscriptions: 4, free: 12, pro: 3, team: 1 },
    { date: 'Nov 04', views: 1500, subscriptions: 9, free: 20, pro: 7, team: 2 },
    { date: 'Nov 05', views: 1600, subscriptions: 8, free: 22, pro: 6, team: 2 },
    { date: 'Nov 06', views: 1450, subscriptions: 6, free: 18, pro: 5, team: 1 },
    { date: 'Nov 07', views: 1800, subscriptions: 12, free: 25, pro: 9, team: 3 },
];

const TOKEN_USAGE = {
    input: 4500000,
    output: 1200000,
    total: 5700000,
    cost: 450.25
};

export default function FinanceTab() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Financial Performance Header */}
            <div className="card p-6 border-emerald-500/20 bg-emerald-500/5">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <DollarSign className="w-6 h-6 text-emerald-400" /> Financial Overview
                        </h2>
                        <p className="text-sm text-emerald-400/60 mt-1">Real-time revenue, expense, and profit tracking</p>
                    </div>
                    <div className="flex items-center gap-8 text-right">
                        <div>
                            <div className="text-sm text-muted-foreground mb-1">Total Revenue</div>
                            <div className="text-2xl font-black text-white font-mono">
                                ${FINANCIAL_DATA.revenue.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </div>
                        </div>
                        <div className="h-10 w-px bg-border/50"></div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-1">Total Expenses</div>
                            <div className="text-2xl font-black text-red-400 font-mono">
                                -${FINANCIAL_DATA.expenses.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </div>
                        </div>
                        <div className="h-10 w-px bg-border/50"></div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-1">Net Profit</div>
                            <div className="text-3xl font-black text-emerald-400 font-mono">
                                ${(FINANCIAL_DATA.revenue.total - FINANCIAL_DATA.expenses.total).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-1">Margin</div>
                            <div className="text-xl font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                                {((1 - FINANCIAL_DATA.expenses.total / FINANCIAL_DATA.revenue.total) * 100).toFixed(1)}%
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Breakdown Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Revenue Breakdown */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-white flex items-center gap-2">
                                <ArrowUpRight className="w-4 h-4 text-emerald-400" /> Income Sources
                            </h3>
                        </div>
                        <div className="flex h-6 rounded-lg overflow-hidden w-full bg-secondary/50 ring-1 ring-border/50">
                            {FINANCIAL_DATA.revenue.sources.map((source, i) => (
                                <div key={i} style={{ width: `${(source.value / FINANCIAL_DATA.revenue.total) * 100}%`, backgroundColor: source.color }} title={`${source.name}: $${source.value}`} />
                            ))}
                        </div>
                        <div className="grid gap-3 pt-2">
                            {FINANCIAL_DATA.revenue.sources.map((source, i) => (
                                <div key={i} className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-white/5 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                                        <span className="text-muted-foreground font-medium">{source.name}</span>
                                    </div>
                                    <span className="font-mono text-white font-bold">${source.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Expense Breakdown */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-white flex items-center gap-2">
                                <ArrowDownRight className="w-4 h-4 text-red-400" /> Operational Costs
                            </h3>
                        </div>
                        <div className="flex h-6 rounded-lg overflow-hidden w-full bg-secondary/50 ring-1 ring-border/50">
                            {FINANCIAL_DATA.expenses.breakdown.map((expense, i) => (
                                <div key={i} style={{ width: `${(expense.value / FINANCIAL_DATA.expenses.total) * 100}%`, backgroundColor: expense.color }} title={`${expense.name}: $${expense.value}`} />
                            ))}
                        </div>
                        <div className="grid gap-3 pt-2">
                            {FINANCIAL_DATA.expenses.breakdown.map((expense, i) => (
                                <div key={i} className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-white/5 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: expense.color }} />
                                        <span className="text-muted-foreground font-medium">{expense.name}</span>
                                    </div>
                                    <span className="font-mono text-red-300 font-bold">-${expense.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* MRR Growth */}
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary" /> MRR Growth</h2>
                            <p className="text-sm text-muted-foreground">Monthly Recurring Revenue History</p>
                        </div>
                        <div className="text-2xl font-bold text-white font-mono">$12,450</div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={FINANCIAL_DATA.revenue.history}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                <XAxis dataKey="month" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#333', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                    formatter={(value) => [`$${value}`, 'Revenue']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Subscriptions - Bar Chart */}
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold flex items-center gap-2"><CreditCard className="w-5 h-5 text-indigo-400" /> New Subscriptions</h2>
                            <p className="text-sm text-muted-foreground">Daily conversions by plan type</p>
                        </div>
                        <select className="bg-secondary/30 border border-border rounded-md text-sm px-2 py-1 outline-none">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ANALYTICS_DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <RechartsTooltip
                                    cursor={{ fill: '#ffffff05' }}
                                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#333', borderRadius: '8px' }}
                                />
                                <Legend />
                                <Bar dataKey="free" stackId="a" fill="#94a3b8" name="Free" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="pro" stackId="a" fill="#8b5cf6" name="Pro" />
                                <Bar dataKey="team" stackId="a" fill="#10b981" name="Team" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Token Usage & Cost Analysis */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="card p-6 col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-500" /> Token Economics (Cost Analysis)</h3>
                        <span className="text-sm text-muted-foreground">Est. Hourly Cost: <span className="text-white font-mono">$0.62</span></span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 flex flex-col">
                            <span className="text-xs text-blue-400 uppercase font-bold tracking-wider mb-1">Total Input</span>
                            <span className="text-2xl font-mono font-bold text-white">{TOKEN_USAGE.input.toLocaleString()}</span>
                            <span className="text-xs text-muted-foreground mt-1">~${(TOKEN_USAGE.input * 0.000001).toFixed(2)} cost</span>
                        </div>
                        <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 flex flex-col">
                            <span className="text-xs text-purple-400 uppercase font-bold tracking-wider mb-1">Total Output</span>
                            <span className="text-2xl font-mono font-bold text-white">{TOKEN_USAGE.output.toLocaleString()}</span>
                            <span className="text-xs text-muted-foreground mt-1">~${(TOKEN_USAGE.output * 0.000002).toFixed(2)} cost</span>
                        </div>
                        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 flex flex-col">
                            <span className="text-xs text-emerald-400 uppercase font-bold tracking-wider mb-1">Total Spent</span>
                            <span className="text-2xl font-mono font-bold text-white">${TOKEN_USAGE.cost.toFixed(2)}</span>
                            <span className="text-xs text-emerald-400 mt-1">Low Latency Mode</span>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Token Consumption Distribution</span>
                            <span>82% Input / 18% Output</span>
                        </div>
                        <div className="h-3 bg-secondary rounded-full overflow-hidden flex ring-1 ring-border/50">
                            <div style={{ width: `${(TOKEN_USAGE.input / TOKEN_USAGE.total) * 100}%` }} className="bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                            <div style={{ width: `${(TOKEN_USAGE.output / TOKEN_USAGE.total) * 100}%` }} className="bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                        </div>
                        <div className="flex justify-between text-xs font-medium">
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Prompts & Context</div>
                            <div className="flex items-center gap-2">Completions & Reasoning <div className="w-2 h-2 rounded-full bg-purple-500" /></div>
                        </div>
                    </div>
                </div>

                {/* Profit/Loss Snapshot */}
                <div className="card p-6 bg-gradient-to-br from-card to-background">
                    <h3 className="font-bold mb-6 flex items-center gap-2"><PieChart className="w-5 h-5 text-gray-400" /> P&L Snapshot</h3>
                    <div className="flex items-center justify-center relative h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                                <Pie
                                    data={[
                                        { name: 'Profit', value: FINANCIAL_DATA.revenue.total - FINANCIAL_DATA.expenses.total, color: '#10b981' },
                                        { name: 'Expenses', value: FINANCIAL_DATA.expenses.total, color: '#ef4444' }
                                    ]}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {[{ color: '#10b981' }, { color: '#ef4444' }].map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    formatter={(value) => `$${value?.toLocaleString()}`}
                                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#333', borderRadius: '8px' }}
                                />
                            </RechartsPieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-black text-white">{((1 - FINANCIAL_DATA.expenses.total / FINANCIAL_DATA.revenue.total) * 100).toFixed(0)}%</span>
                            <span className="text-xs text-muted-foreground uppercase font-bold tracking-wide">Margin</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        <div className="text-center p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <div className="text-xs text-emerald-400 font-bold uppercase">Profit</div>
                            <div className="font-mono text-white">${(FINANCIAL_DATA.revenue.total - FINANCIAL_DATA.expenses.total).toLocaleString()}</div>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                            <div className="text-xs text-red-400 font-bold uppercase">Cost</div>
                            <div className="font-mono text-white">${FINANCIAL_DATA.expenses.total.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
