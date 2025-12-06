import { Check, Star, Shield, Zap, Image as ImageIcon, Plus, Edit, Trash2, Crown, Sparkles, X, Calendar, Search } from 'lucide-react';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { toast } from 'sonner';

const INITIAL_PLANS = [
    {
        id: 'free',
        name: 'Starter',
        price: 0,
        period: 'forever',
        features: ['5 Study Packs/mo', 'Basic AI Models', 'Community Support'],
        bonuses: [],
        highlight: false,
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        subscribers: 8540,
        active: true,
        description: 'Perfect for casual learners.'
    },
    {
        id: 'pro',
        name: 'Scholar Pro',
        price: 12.99,
        period: 'month',
        features: ['Unlimited Study Packs', 'Advanced AI (GPT-4/Claude 3)', 'Exam Generator', 'Priority Support'],
        bonuses: ['14-Day Free Trial', 'Offline Mode'],
        highlight: true,
        tag: 'MOST POPULAR',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
        subscribers: 1250,
        active: true,
        description: 'For serious students who want to excel.'
    },
    {
        id: 'elite',
        name: 'Academic Elite',
        price: 24.99,
        period: 'month',
        features: ['Everything in Pro', '1-on-1 AI Tutor', 'Research Assistant', 'API Access'],
        bonuses: ['1 Month Free (Annual)', 'Beta Features Access'],
        highlight: false,
        tag: 'BEST VALUE',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
        subscribers: 340,
        active: true,
        description: 'Ultimate power for researchers and heavy users.'
    }
];

const INITIAL_PROMOS = [
    { id: 1, code: 'WELCOME20', discount: 20, type: 'percent', expires: '2025-12-31', uses: 45, status: 'active' },
    { id: 2, code: 'STUDYSUMMER', discount: 50, type: 'percent', expires: '2025-08-31', uses: 12, status: 'expired' },
];

export default function PlansTab() {
    const [plans, setPlans] = useState(INITIAL_PLANS);
    const [promos, setPromos] = useState(INITIAL_PROMOS);

    // Modal States
    const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<any>(null);
    const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);

    // Form States
    const [formData, setFormData] = useState<any>({});
    const [newPromo, setNewPromo] = useState({ code: '', discount: 10, expires: '' });

    // --- PLAN ACTIONS ---
    const handleEditPlan = (plan: any) => {
        setEditingPlan(plan);
        setFormData({ ...plan, featuresString: plan.features.join('\n'), bonusesString: plan.bonuses.join('\n') });
        setIsPlanModalOpen(true);
    };

    const handleCreatePlan = () => {
        setEditingPlan(null);
        setFormData({
            name: '', price: 9.99, period: 'month',
            featuresString: '', bonusesString: '',
            image: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=800&q=80',
            highlight: false
        });
        setIsPlanModalOpen(true);
    };

    const handleSavePlan = () => {
        const features = formData.featuresString.split('\n').filter((f: string) => f.trim() !== '');
        const bonuses = formData.bonusesString ? formData.bonusesString.split('\n').filter((f: string) => f.trim() !== '') : [];

        const planData = {
            ...formData,
            features,
            bonuses,
            price: Number(formData.price),
            subscribers: editingPlan ? editingPlan.subscribers : 0,
            active: true
        };
        delete planData.featuresString;
        delete planData.bonusesString;

        if (editingPlan) {
            setPlans(plans.map(p => p.id === editingPlan.id ? { ...planData, id: p.id } : p));
            toast.success(`Updated ${planData.name} successfully`);
        } else {
            setPlans([...plans, { ...planData, id: Date.now().toString() }]);
            toast.success(`Created ${planData.name} successfully`);
        }
        setIsPlanModalOpen(false);
    };

    const handleDeletePlan = (id: string) => {
        if (confirm('Are you sure you want to delete this plan?')) {
            setPlans(plans.filter(p => p.id !== id));
            toast.success('Plan deleted');
        }
    };

    // --- PROMO ACTIONS ---
    const handleAddPromo = () => {
        if (!newPromo.code || !newPromo.expires) {
            toast.error('Please fill in code and expiry date');
            return;
        }
        setPromos([...promos, {
            id: Date.now(),
            code: newPromo.code.toUpperCase(),
            discount: Number(newPromo.discount),
            type: 'percent',
            expires: newPromo.expires,
            uses: 0,
            status: 'active'
        }]);
        setNewPromo({ code: '', discount: 10, expires: '' });
        toast.success('Promo code created');
    };

    const handleDeletePromo = (id: number) => {
        setPromos(promos.filter(p => p.id !== id));
        toast.success('Promo code removed');
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white">Subscription Management</h2>
                    <p className="text-muted-foreground">Manage pricing tiers and promotional campaigns.</p>
                </div>
                <button onClick={handleCreatePlan} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Create New Plan
                </button>
            </div>

            {/* Plans Grid */}
            <div className="grid md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`group relative card overflow-hidden border-2 transition-all duration-300 hover:scale-[1.02] ${plan.highlight ? 'border-primary shadow-[0_0_20px_rgba(139,92,246,0.3)]' : 'border-border'}`}
                    >
                        {plan.tag && (
                            <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-accent-purple text-white text-xs font-bold px-3 py-1 rounded-bl-xl shadow-lg z-10">
                                {plan.tag}
                            </div>
                        )}

                        <div className="h-32 w-full relative overflow-hidden bg-secondary">
                            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                            <img
                                src={plan.image || 'https://via.placeholder.com/800x400'}
                                alt={plan.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80"
                            />
                        </div>

                        <div className="p-6 pt-2 relative z-20">
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    {plan.name}
                                    {plan.id === 'elite' && <Crown className="w-4 h-4 text-yellow-400 fill-yellow-400" />}
                                </h3>
                                <div className="text-sm text-muted-foreground">{plan.subscribers.toLocaleString()} subscribers</div>
                            </div>

                            <div className="mb-6">
                                <span className="text-3xl font-black text-white">${plan.price}</span>
                                <span className="text-muted-foreground">/{plan.period}</span>
                            </div>

                            <div className="space-y-2 mb-8 min-h-[120px]">
                                {plan.features.slice(0, 5).map((feature, i) => (
                                    <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                        <span className="line-clamp-1">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button onClick={() => handleEditPlan(plan)} className="btn-outline flex-1 text-sm feature-font">
                                    <Edit className="w-4 h-4 mr-2" /> Edit
                                </button>
                                <button onClick={() => handleDeletePlan(plan.id)} className="p-2.5 rounded-lg border border-border hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Promo Code Manager */}
            <div className="card p-6 border-dashed border-2 bg-transparent">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-xl">
                            <Zap className="w-6 h-6 text-yellow-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white">Promo Codes</h3>
                            <p className="text-sm text-muted-foreground">Active campaigns and discount tracking.</p>
                        </div>
                    </div>

                    {/* Quick Add Promo */}
                    <div className="flex items-center gap-2 bg-secondary/30 p-2 rounded-lg border border-border">
                        <input
                            type="text"
                            placeholder="Code (e.g. SALE50)"
                            className="bg-transparent border-none outline-none text-xs w-32 px-2 uppercase font-mono placeholder:normal-case"
                            value={newPromo.code}
                            onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="%"
                            className="bg-transparent border-none outline-none text-xs w-12 px-2 border-l border-border"
                            value={newPromo.discount}
                            onChange={(e) => setNewPromo({ ...newPromo, discount: Number(e.target.value) })}
                        />
                        <input
                            type="date"
                            className="bg-transparent border-none outline-none text-xs w-24 px-2 border-l border-border text-muted-foreground"
                            value={newPromo.expires}
                            onChange={(e) => setNewPromo({ ...newPromo, expires: e.target.value })}
                        />
                        <button onClick={handleAddPromo} className="p-1 rounded bg-primary text-primary-foreground hover:bg-primary/90">
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-xs uppercase text-muted-foreground border-b border-border/50">
                            <tr>
                                <th className="pb-3 pl-2">Code</th>
                                <th className="pb-3">Discount</th>
                                <th className="pb-3">Expires</th>
                                <th className="pb-3">Uses</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3 text-right pr-2">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30 text-sm">
                            {promos.map((promo) => (
                                <tr key={promo.id}>
                                    <td className="py-3 pl-2 font-mono font-bold text-white tracking-wide">{promo.code}</td>
                                    <td className="py-3 text-emerald-400 font-bold">{promo.discount}% OFF</td>
                                    <td className="py-3 text-muted-foreground flex items-center gap-2">
                                        <Calendar className="w-3 h-3" /> {promo.expires}
                                    </td>
                                    <td className="py-3">{promo.uses}</td>
                                    <td className="py-3">
                                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${promo.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                            {promo.status}
                                        </span>
                                    </td>
                                    <td className="py-3 text-right pr-2">
                                        <button onClick={() => handleDeletePromo(promo.id)} className="text-muted-foreground hover:text-red-500 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Plan Modal */}
            <Dialog.Root open={isPlanModalOpen} onOpenChange={setIsPlanModalOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50" />
                    <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-card border border-border rounded-xl p-6 shadow-2xl z-50 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">{editingPlan ? 'Edit Plan' : 'Create New Plan'}</h3>
                            <Dialog.Close className="text-muted-foreground hover:text-white"><X className="w-5 h-5" /></Dialog.Close>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                                <label className="label">Plan Name</label>
                                <input className="input" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="label">Tag (Optional)</label>
                                <input className="input" placeholder="e.g. BEST VALUE" value={formData.tag || ''} onChange={e => setFormData({ ...formData, tag: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="label">Price ($)</label>
                                <input type="number" className="input" value={formData.price || 0} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="label">Billing Period</label>
                                <select className="input" value={formData.period || 'month'} onChange={e => setFormData({ ...formData, period: e.target.value })}>
                                    <option value="month">Monthly</option>
                                    <option value="year">Yearly</option>
                                    <option value="forever">Lifetime</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2 mb-4">
                            <label className="label">Cover Image URL</label>
                            <input className="input" value={formData.image || ''} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                        </div>

                        <div className="space-y-2 mb-4">
                            <label className="label">Features (One per line)</label>
                            <textarea className="input min-h-[100px]" value={formData.featuresString || ''} onChange={e => setFormData({ ...formData, featuresString: e.target.value })} placeholder="Unlimited Access&#10;Priority Support..." />
                        </div>

                        <div className="space-y-2 mb-6">
                            <label className="label">Bonuses (One per line)</label>
                            <textarea className="input min-h-[60px]" value={formData.bonusesString || ''} onChange={e => setFormData({ ...formData, bonusesString: e.target.value })} placeholder="Free E-Book&#10;Consultation..." />
                        </div>

                        <div className="flex gap-3 justify-end">
                            <Dialog.Close asChild>
                                <button className="btn-secondary">Cancel</button>
                            </Dialog.Close>
                            <button onClick={handleSavePlan} className="btn-primary">Save Plan</button>
                        </div>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    );
}
