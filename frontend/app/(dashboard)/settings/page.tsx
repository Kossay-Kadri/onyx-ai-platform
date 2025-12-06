'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
    Bell, Moon, Sun, Globe, Shield, Key, Trash2,
    Mail, MessageSquare, Save, Monitor
} from 'lucide-react';

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        theme: 'dark',
        language: 'en',
        emailNotifications: true,
        pushNotifications: true,
        weeklyDigest: true,
        marketingEmails: false,
        twoFactor: false,
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast.success('Settings saved successfully!');
        setIsLoading(false);
    };

    const handleDeleteAccount = () => {
        toast.error('Account deletion requires confirmation via email', {
            description: 'Check your inbox for the confirmation link.',
        });
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-muted-foreground mb-8">Manage your preferences and account settings</p>

            <div className="grid gap-8">
                {/* Appearance */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Monitor className="h-5 w-5 text-primary" />
                        Appearance
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Theme</p>
                                <p className="text-sm text-muted-foreground">Choose your preferred theme</p>
                            </div>
                            <div className="flex gap-2">
                                {[
                                    { value: 'light', icon: Sun, label: 'Light' },
                                    { value: 'dark', icon: Moon, label: 'Dark' },
                                    { value: 'system', icon: Monitor, label: 'System' },
                                ].map((theme) => (
                                    <button
                                        key={theme.value}
                                        onClick={() => setSettings({ ...settings, theme: theme.value })}
                                        className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${settings.theme === theme.value
                                                ? 'bg-primary text-white'
                                                : 'bg-secondary text-muted-foreground hover:text-white'
                                            }`}
                                    >
                                        <theme.icon className="h-4 w-4" />
                                        {theme.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Language</p>
                                <p className="text-sm text-muted-foreground">Select your preferred language</p>
                            </div>
                            <select
                                value={settings.language}
                                onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                                className="input w-40"
                            >
                                <option value="en">English</option>
                                <option value="fr">Français</option>
                                <option value="es">Español</option>
                                <option value="de">Deutsch</option>
                                <option value="ar">العربية</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Bell className="h-5 w-5 text-primary" />
                        Notifications
                    </h3>
                    <div className="space-y-4">
                        {[
                            { key: 'emailNotifications', icon: Mail, title: 'Email Notifications', desc: 'Receive updates about your packs via email' },
                            { key: 'pushNotifications', icon: Bell, title: 'Push Notifications', desc: 'Get instant notifications in your browser' },
                            { key: 'weeklyDigest', icon: MessageSquare, title: 'Weekly Digest', desc: 'Receive a weekly summary of your activity' },
                            { key: 'marketingEmails', icon: Mail, title: 'Marketing Emails', desc: 'Receive news and promotional content' },
                        ].map((item) => (
                            <div key={item.key} className="flex items-center justify-between">
                                <div className="flex items-start gap-3">
                                    <item.icon className="h-5 w-5 text-muted-foreground mt-0.5" />
                                    <div>
                                        <p className="font-medium text-white">{item.title}</p>
                                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSettings({ ...settings, [item.key]: !settings[item.key as keyof typeof settings] })}
                                    className={`w-12 h-6 rounded-full transition-colors relative ${settings[item.key as keyof typeof settings] ? 'bg-primary' : 'bg-secondary'
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${settings[item.key as keyof typeof settings] ? 'left-7' : 'left-1'
                                            }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Security */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Shield className="h-5 w-5 text-primary" />
                        Security
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Two-Factor Authentication</p>
                                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                            </div>
                            <button
                                onClick={() => {
                                    setSettings({ ...settings, twoFactor: !settings.twoFactor });
                                    toast.success(settings.twoFactor ? '2FA disabled' : '2FA enabled');
                                }}
                                className={`w-12 h-6 rounded-full transition-colors relative ${settings.twoFactor ? 'bg-primary' : 'bg-secondary'
                                    }`}
                            >
                                <span
                                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${settings.twoFactor ? 'left-7' : 'left-1'
                                        }`}
                                />
                            </button>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Change Password</p>
                                <p className="text-sm text-muted-foreground">Update your password regularly</p>
                            </div>
                            <button
                                onClick={() => toast.info('Password change email sent!')}
                                className="btn-secondary py-2 px-4 gap-2"
                            >
                                <Key className="h-4 w-4" />
                                Change
                            </button>
                        </div>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="card border-error/50">
                    <h3 className="text-lg font-semibold text-error mb-4 flex items-center gap-2">
                        <Trash2 className="h-5 w-5" />
                        Danger Zone
                    </h3>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-white">Delete Account</p>
                            <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                        </div>
                        <button
                            onClick={handleDeleteAccount}
                            className="btn-destructive py-2 px-4"
                        >
                            Delete Account
                        </button>
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="btn-primary py-3 gap-2 w-full md:w-auto md:px-8"
                >
                    <Save className="h-4 w-4" />
                    {isLoading ? 'Saving...' : 'Save Settings'}
                </button>
            </div>
        </div>
    );
}
