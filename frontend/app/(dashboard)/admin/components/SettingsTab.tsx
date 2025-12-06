import { useState } from 'react';
import { Save, Shield, Globe, Bell, Server, ToggleLeft, Mail, RefreshCw, Database, AlertCircle, Palette, Cpu, Key } from 'lucide-react';
import { toast } from 'sonner';
import clsx from 'clsx';

const INITIAL_FLAGS = [
    { id: 'beta_features', name: 'Beta Features', description: 'Enable experimental features for all users.', enabled: false },
    { id: 'maintenance_mode', name: 'Maintenance Mode', description: 'Put the site in maintenance mode. Only admins can access.', enabled: false },
    { id: 'new_dashboard', name: 'New Dashboard UI', description: 'Enable the redesigned dashboard layout.', enabled: true },
    { id: 'registrations', name: 'Allow Registrations', description: 'Allow new users to sign up.', enabled: true },
    { id: 'social_login', name: 'Social Login', description: 'Enable Google and GitHub login methods.', enabled: true },
];

export default function SettingsTab() {
    const [loading, setLoading] = useState(false);
    const [flags, setFlags] = useState(INITIAL_FLAGS);

    // Config States
    const [general, setGeneral] = useState({
        siteName: 'Onyx AI',
        supportEmail: 'support@onyx-ai.com',
        language: 'en',
        timezone: 'UTC'
    });

    const [branding, setBranding] = useState({
        theme: 'dark',
        primaryColor: '#6366f1', // Indigo
        logoUrl: ''
    });

    const [access, setAccess] = useState({
        requireVerification: true,
        domainRestriction: 'none', // none, whitelist, blacklist
        domainList: ''
    });

    const [security, setSecurity] = useState({
        enforce2FA: false,
        passwordPolicy: 'strong',
        sessionTimeout: 60
    });

    const [aiConfig, setAiConfig] = useState({
        engine: 'Bohrium AI',
        passKey: 'bh-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
    });

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success('System configuration updated');
        }, 1000);
    };

    const toggleFlag = (id: string) => {
        setFlags(prev => prev.map(flag =>
            flag.id === id ? { ...flag, enabled: !flag.enabled } : flag
        ));
        const flag = flags.find(f => f.id === id);
        if (flag) toast.success(`${flag.name} ${!flag.enabled ? 'enabled' : 'disabled'}`);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">System Settings</h2>
                    <p className="text-muted-foreground">Manage global configurations and preferences.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="btn-primary flex items-center gap-2"
                >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Core Config */}
                <div className="lg:col-span-2 space-y-6">

                    {/* General Settings */}
                    <div className="card p-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Globe className="w-5 h-5 text-blue-400" /> General Configuration
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Site Name</label>
                                <input
                                    type="text"
                                    value={general.siteName}
                                    onChange={e => setGeneral({ ...general, siteName: e.target.value })}
                                    className="input w-full"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Support Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="email"
                                        value={general.supportEmail}
                                        onChange={e => setGeneral({ ...general, supportEmail: e.target.value })}
                                        className="input w-full pl-9"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Default Language</label>
                                <select
                                    value={general.language}
                                    onChange={e => setGeneral({ ...general, language: e.target.value })}
                                    className="input w-full"
                                >
                                    <option value="en">English (US)</option>
                                    <option value="es">Spanish</option>
                                    <option value="fr">French</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Timezone</label>
                                <select
                                    value={general.timezone}
                                    onChange={e => setGeneral({ ...general, timezone: e.target.value })}
                                    className="input w-full"
                                >
                                    <option value="UTC">UTC (Universal)</option>
                                    <option value="EST">Eastern Time (US)</option>
                                    <option value="CET">Central European Time</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Branding & Appearance */}
                    <div className="card p-6 bg-gradient-to-br from-card to-purple-500/5">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-pink-400" /> Branding & Appearance
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-muted-foreground">Interface Theme</label>
                                <div className="flex gap-4">
                                    {['dark', 'light', 'system'].map((theme) => (
                                        <label key={theme} className={clsx(
                                            "flex-1 cursor-pointer border rounded-lg p-3 text-center text-sm capitalize transition-colors",
                                            branding.theme === theme
                                                ? "border-primary bg-primary/10 text-primary font-bold"
                                                : "border-border hover:bg-secondary/50"
                                        )}>
                                            <input
                                                type="radio"
                                                name="theme"
                                                className="hidden"
                                                checked={branding.theme === theme}
                                                onChange={() => setBranding({ ...branding, theme })}
                                            />
                                            {theme}
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-muted-foreground">Brand Color</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={branding.primaryColor}
                                        onChange={e => setBranding({ ...branding, primaryColor: e.target.value })}
                                        className="h-9 w-16 cursor-pointer rounded bg-transparent border-0"
                                    />
                                    <div className="text-xs text-muted-foreground">
                                        Selected: <span className="font-mono text-white ml-1">{branding.primaryColor}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    {/* AI Configuration */}
                    <div className="card p-6 border-primary/20 bg-primary/5">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Cpu className="w-5 h-5 text-primary" /> AI Engine Configuration
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-muted-foreground">Active Model Engine</label>
                                <select
                                    value={aiConfig.engine}
                                    onChange={e => setAiConfig({ ...aiConfig, engine: e.target.value })}
                                    className="input w-full bg-background"
                                >
                                    <option value="Bohrium AI">Bohrium AI (Recommended)</option>
                                    <option value="GPT-4 Turbo">GPT-4 Turbo</option>
                                    <option value="Claude 3 Opus">Claude 3 Opus</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-muted-foreground">API Pass Key</label>
                                <div className="relative">
                                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="password"
                                        value={aiConfig.passKey}
                                        onChange={e => setAiConfig({ ...aiConfig, passKey: e.target.value })}
                                        className="input w-full pl-9 bg-background"
                                        placeholder="Enter API Key..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Security & Access */}
                    <div className="card p-6 border-red-500/20">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-red-400" /> Security & Access Control
                        </h3>

                        {/* Access Rules */}
                        <div className="mb-6 space-y-4">
                            <div className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg">
                                <div className="space-y-0.5">
                                    <div className="text-sm font-medium text-white">Require Email Verification</div>
                                    <div className="text-xs text-muted-foreground">Users must verify email before accessing the platform.</div>
                                </div>
                                <button
                                    onClick={() => setAccess(a => ({ ...a, requireVerification: !a.requireVerification }))}
                                    className={clsx("relative inline-flex h-6 w-11 items-center rounded-full transition-colors", access.requireVerification ? "bg-emerald-500" : "bg-zinc-700")}
                                >
                                    <span className={clsx("inline-block h-4 w-4 transform rounded-full bg-white transition-transform", access.requireVerification ? "translate-x-6" : "translate-x-1")} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Domain Restriction</label>
                                    <select
                                        value={access.domainRestriction}
                                        onChange={e => setAccess({ ...access, domainRestriction: e.target.value })}
                                        className="input w-full"
                                    >
                                        <option value="none">Open Registration (Any Domain)</option>
                                        <option value="whitelist">Whitelist Only (Specific Domains)</option>
                                        <option value="blacklist">Blacklist (Block Domains)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">
                                        {access.domainRestriction === 'none' ? 'Restricted Domains (Disabled)' :
                                            access.domainRestriction === 'whitelist' ? 'Allowed Domains (comma sep)' : 'Blocked Domains (comma sep)'}
                                    </label>
                                    <input
                                        type="text"
                                        value={access.domainList}
                                        onChange={e => setAccess({ ...access, domainList: e.target.value })}
                                        disabled={access.domainRestriction === 'none'}
                                        placeholder={access.domainRestriction === 'none' ? "Select a restriction mode first" : "example.edu, company.com"}
                                        className="input w-full disabled:opacity-50"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-border/50 my-6" />

                        {/* Admin Security */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between py-2">
                                <div className="space-y-0.5">
                                    <div className="text-sm font-medium text-white">Enforce 2FA for Admins</div>
                                    <div className="text-xs text-muted-foreground">Mandatory Two-Factor Authentication for staff.</div>
                                </div>
                                <button
                                    onClick={() => setSecurity(s => ({ ...s, enforce2FA: !s.enforce2FA }))}
                                    className={clsx("relative inline-flex h-6 w-11 items-center rounded-full transition-colors", security.enforce2FA ? "bg-emerald-500" : "bg-zinc-700")}
                                >
                                    <span className={clsx("inline-block h-4 w-4 transform rounded-full bg-white transition-transform", security.enforce2FA ? "translate-x-6" : "translate-x-1")} />
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Password Policy</label>
                                    <select
                                        value={security.passwordPolicy}
                                        onChange={e => setSecurity({ ...security, passwordPolicy: e.target.value })}
                                        className="input w-full"
                                    >
                                        <option value="strict">Strict (12+ chars, special)</option>
                                        <option value="strong">Strong (8+ chars, mixed)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Session Timeout (min)</label>
                                    <input
                                        type="number"
                                        value={security.sessionTimeout}
                                        onChange={e => setSecurity({ ...security, sessionTimeout: parseInt(e.target.value) })}
                                        className="input w-full"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Status & Flags */}
                <div className="space-y-6">
                    {/* System Status */}
                    <div className="card p-6 bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                                <ActivityBadge />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">System Healthy</h3>
                                <p className="text-xs text-emerald-400">All services operational</p>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Database</span>
                                <span className="text-emerald-500">Connected</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Redis Cache</span>
                                <span className="text-emerald-500">Connected</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">API Gateway</span>
                                <span className="text-emerald-500">Operational</span>
                            </div>
                            <div className="pt-2 mt-2 border-t border-emerald-500/20 text-xs text-muted-foreground text-right">
                                Last checked: Just now
                            </div>
                        </div>
                    </div>

                    {/* Feature Flags */}
                    <div className="card p-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <ToggleLeft className="w-5 h-5 text-purple-400" /> Feature Management
                        </h3>
                        <div className="space-y-4">
                            {flags.map((flag) => (
                                <div key={flag.id} className="p-3 rounded-lg bg-secondary/20 border border-border/50">
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="font-medium text-sm text-white">{flag.name}</div>
                                        <button
                                            onClick={() => toggleFlag(flag.id)}
                                            className={clsx(
                                                "relative inline-flex h-5 w-9 items-center rounded-full transition-colors",
                                                flag.enabled ? "bg-primary" : "bg-zinc-700"
                                            )}
                                        >
                                            <span className={clsx("inline-block h-3 w-3 transform rounded-full bg-white transition-transform", flag.enabled ? "translate-x-5" : "translate-x-1")} />
                                        </button>
                                    </div>
                                    <div className="text-xs text-muted-foreground">{flag.description}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="card p-6">
                        <h3 className="text-sm font-bold text-muted-foreground uppercase mb-4 flex items-center gap-2">
                            <Bell className="w-4 h-4" /> Notifications
                        </h3>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="checkbox" defaultChecked />
                                <span className="text-sm">Email Alerts on Critical Error</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="checkbox" defaultChecked />
                                <span className="text-sm">Weekly Analytics Digest</span>
                            </label>
                        </div>
                    </div>

                    {/* Maintenance Actions */}
                    <div className="card p-6">
                        <h3 className="text-sm font-bold text-muted-foreground uppercase mb-4 flex items-center gap-2">
                            <Server className="w-4 h-4" /> Maintenance
                        </h3>
                        <div className="space-y-3">
                            <button className="w-full btn-secondary text-xs justify-start" onClick={() => toast.success('Cache cleared')}>
                                <RefreshCw className="w-3 h-3 mr-2" /> Clear System Cache
                            </button>
                            <button className="w-full btn-secondary text-xs justify-start" onClick={() => toast.success('Backup started')}>
                                <Database className="w-3 h-3 mr-2" /> Trigger Database Backup
                            </button>
                            <div className="pt-2">
                                <button className="w-full bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 rounded-lg px-4 py-2 text-xs font-medium flex items-center justify-center transition-colors">
                                    <AlertCircle className="w-3 h-3 mr-2" /> Restart Services
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}

function ActivityBadge() {
    return (
        <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
    );
}
