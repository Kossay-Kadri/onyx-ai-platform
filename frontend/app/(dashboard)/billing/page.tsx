'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
    CreditCard, Check, Zap, Crown, Building,
    Download, Calendar, AlertCircle, ExternalLink
} from 'lucide-react';

const plans = [
    {
        id: 'free',
        name: 'Free',
        price: 0,
        features: ['3 Study Packs/month', '25MB uploads', '5 files/pack', 'Basic summaries'],
        current: false,
    },
    {
        id: 'student-pro',
        name: 'Student Pro',
        price: 9,
        features: ['15 Study Packs/month', '100MB uploads', '15 files/pack', 'All sections', 'CV Builder', 'PDF exports'],
        current: true,
        popular: true,
    },
    {
        id: 'power-user',
        name: 'Power User',
        price: 24,
        features: ['50 Study Packs/month', '250MB uploads', '25 files/pack', 'Priority queue', 'API access'],
        current: false,
    },
    {
        id: 'team',
        name: 'Team',
        price: 99,
        features: ['Unlimited packs', '500MB uploads', 'Multi-seat (10)', 'Analytics', 'Custom branding'],
        current: false,
    },
];

const invoices = [
    { id: 'INV-2024-001', date: 'Dec 1, 2024', amount: 9.00, status: 'Paid' },
    { id: 'INV-2024-002', date: 'Nov 1, 2024', amount: 9.00, status: 'Paid' },
    { id: 'INV-2024-003', date: 'Oct 1, 2024', amount: 9.00, status: 'Paid' },
];

export default function BillingPage() {
    const [selectedPlan, setSelectedPlan] = useState('student-pro');

    const handleUpgrade = (planId: string) => {
        if (planId === 'student-pro') {
            toast.info('You are already on this plan');
            return;
        }
        toast.success(`Upgrading to ${plans.find(p => p.id === planId)?.name}...`, {
            description: 'You will be redirected to the payment page.',
        });
    };

    const handleCancelSubscription = () => {
        toast.error('Subscription cancellation initiated', {
            description: 'Your plan will remain active until the end of the billing period.',
        });
    };

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">Billing</h1>
            <p className="text-muted-foreground mb-8">Manage your subscription and payment methods</p>

            <div className="grid gap-8">
                {/* Current Plan */}
                <div className="card bg-gradient-to-br from-primary/10 to-accent-purple/10 border-primary/30">
                    <div className="flex items-start justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Crown className="h-5 w-5 text-primary" />
                                <span className="text-sm text-primary font-medium">Current Plan</span>
                            </div>
                            <h2 className="text-2xl font-bold text-white">Student Pro</h2>
                            <p className="text-muted-foreground mt-1">$9/month • Renews Dec 1, 2025</p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-bold text-white">$9<span className="text-lg text-muted-foreground">/mo</span></p>
                            <button
                                onClick={handleCancelSubscription}
                                className="text-sm text-error hover:underline mt-2"
                            >
                                Cancel subscription
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-3 rounded-lg bg-onyx-900/50">
                            <p className="text-sm text-muted-foreground">Packs Used</p>
                            <p className="text-xl font-bold text-white">7 / 15</p>
                        </div>
                        <div className="p-3 rounded-lg bg-onyx-900/50">
                            <p className="text-sm text-muted-foreground">Storage Used</p>
                            <p className="text-xl font-bold text-white">42 MB</p>
                        </div>
                        <div className="p-3 rounded-lg bg-onyx-900/50">
                            <p className="text-sm text-muted-foreground">Builder Docs</p>
                            <p className="text-xl font-bold text-white">5 / 20</p>
                        </div>
                        <div className="p-3 rounded-lg bg-onyx-900/50">
                            <p className="text-sm text-muted-foreground">Days Left</p>
                            <p className="text-xl font-bold text-white">26</p>
                        </div>
                    </div>
                </div>

                {/* Plans */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Available Plans</h3>
                    <div className="grid md:grid-cols-4 gap-4">
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`card relative ${plan.current ? 'border-primary ring-2 ring-primary/20' : ''
                                    } ${plan.popular ? 'md:-mt-2 md:mb-2' : ''}`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-xs font-medium rounded-full">
                                        Popular
                                    </div>
                                )}
                                <div className="text-center mb-4">
                                    <h4 className="font-semibold text-white">{plan.name}</h4>
                                    <p className="text-3xl font-bold text-white mt-2">
                                        ${plan.price}
                                        <span className="text-sm text-muted-foreground">/mo</span>
                                    </p>
                                </div>
                                <ul className="space-y-2 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Check className="h-4 w-4 text-success shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    onClick={() => handleUpgrade(plan.id)}
                                    className={`w-full py-2 rounded-lg font-medium transition-colors ${plan.current
                                            ? 'bg-primary/20 text-primary cursor-default'
                                            : 'bg-secondary hover:bg-secondary/80 text-white'
                                        }`}
                                >
                                    {plan.current ? 'Current Plan' : 'Upgrade'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Payment Method */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary" />
                        Payment Method
                    </h3>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-8 rounded bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-xs font-bold">
                                VISA
                            </div>
                            <div>
                                <p className="font-medium text-white">•••• •••• •••• 4242</p>
                                <p className="text-sm text-muted-foreground">Expires 12/26</p>
                            </div>
                        </div>
                        <button
                            onClick={() => toast.info('Redirecting to payment portal...')}
                            className="btn-secondary py-2 px-4"
                        >
                            Update
                        </button>
                    </div>
                </div>

                {/* Billing History */}
                <div className="card">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        Billing History
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Invoice</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoices.map((invoice) => (
                                    <tr key={invoice.id} className="border-b border-border/50">
                                        <td className="py-3 px-4 text-white font-mono text-sm">{invoice.id}</td>
                                        <td className="py-3 px-4 text-muted-foreground">{invoice.date}</td>
                                        <td className="py-3 px-4 text-white">${invoice.amount.toFixed(2)}</td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-1 text-xs rounded-full bg-success/20 text-success">
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <button
                                                onClick={() => toast.success('Invoice downloaded!')}
                                                className="text-primary hover:underline text-sm flex items-center gap-1 ml-auto"
                                            >
                                                <Download className="h-4 w-4" />
                                                PDF
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
