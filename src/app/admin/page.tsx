'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Guest } from '@/lib/supabase';
import { Loader2, Copy, Check, Plus, RefreshCw } from 'lucide-react';

export default function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pin, setPin] = useState('');

    const [guests, setGuests] = useState<Guest[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [formLoading, setFormLoading] = useState(false);
    const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

    // New guest form
    const [newGuest, setNewGuest] = useState({ name: '', title: '', slug: '' });

    useEffect(() => {
        if (isAuthenticated) {
            fetchGuests();
        }
    }, [isAuthenticated]);

    const fetchGuests = async () => {
        setIsLoading(true);
        const { data, error } = await supabase.from('guests').select('*').order('created_at', { ascending: false });
        if (!error && data) {
            setGuests(data);
        }
        setIsLoading(false);
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === 'shahd11') { // Simple hardcoded demo PIN
            setIsAuthenticated(true);
        } else {
            alert('Incorrect PIN');
        }
    };

    const generateSlug = (name: string) => {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Math.floor(Math.random() * 1000);
    };

    const handleCreateGuest = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormLoading(true);
        const finalSlug = newGuest.slug || generateSlug(newGuest.name);

        const { error } = await supabase.from('guests').insert([
            { name: newGuest.name, title: newGuest.title, slug: finalSlug, status: 'pending' }
        ]);

        if (error) {
            alert('Error creating invite: ' + error.message);
        } else {
            setNewGuest({ name: '', title: '', slug: '' });
            fetchGuests();
        }
        setFormLoading(false);
    };

    const copyLink = (slug: string) => {
        const link = `${window.location.origin}/${slug}`;
        navigator.clipboard.writeText(link);
        setCopiedSlug(slug);
        setTimeout(() => setCopiedSlug(null), 2000);
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-[#0B0E14] flex items-center justify-center p-4">
                <form onSubmit={handleLogin} className="premium-glass p-8 max-w-sm w-full rounded-lg text-center border-t-2 border-[#D4AF37]">
                    <h1 className="text-2xl font-serif text-[#D4AF37] mb-6">Admin Access</h1>
                    <input
                        type="password"
                        placeholder="Enter PIN (admin123)"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        className="w-full bg-[#151921] border border-white/10 rounded-md px-4 py-3 text-white mb-4 focus:border-[#D4AF37] outline-none"
                    />
                    <button type="submit" className="w-full bg-[#D4AF37] text-black py-3 font-medium rounded-md hover:bg-[#FBF5E5] transition-colors">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    const stats = {
        total: guests.length,
        attending: guests.filter(g => g.status === 'attending').length,
        declined: guests.filter(g => g.status === 'declined').length,
        pending: guests.filter(g => g.status === 'pending').length,
    };

    return (
        <div className="min-h-screen bg-[#0B0E14] text-white p-4 sm:p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">

                <header className="flex justify-between items-end border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-3xl font-serif text-[#D4AF37]">VIP Dashboard</h1>
                        <p className="text-white/50 mt-1">Manage PR Circle Forum Invitations</p>
                    </div>
                    <button onClick={fetchGuests} className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-[#D4AF37]/50 rounded text-sm transition-colors text-white/70 hover:text-white">
                        <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Total Invites', val: stats.total, color: 'text-white' },
                        { label: 'Attending', val: stats.attending, color: 'text-green-400' },
                        { label: 'Declined', val: stats.declined, color: 'text-red-400' },
                        { label: 'Pending', val: stats.pending, color: 'text-[#D4AF37]' },
                    ].map((s) => (
                        <div key={s.label} className="premium-glass p-6 rounded-lg border-t border-white/5">
                            <p className="text-white/40 text-xs tracking-widest uppercase mb-2">{s.label}</p>
                            <p className={`text-3xl font-serif ${s.color}`}>{s.val}</p>
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-[350px_1fr] gap-8">

                    {/* Create Form */}
                    <div className="premium-glass p-6 rounded-lg h-fit sticky top-8">
                        <h2 className="text-xl font-serif text-[#D4AF37] mb-6 flex items-center gap-2">
                            <Plus className="w-5 h-5" /> New VIP Invite
                        </h2>
                        <form onSubmit={handleCreateGuest} className="space-y-4">
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Guest Name</label>
                                <input required type="text" value={newGuest.name} onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })} className="w-full bg-[#151921] border border-white/10 rounded px-4 py-2 text-white focus:border-[#D4AF37] outline-none" placeholder="e.g. Shahd Hany" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Job Title (Optional)</label>
                                <input type="text" value={newGuest.title} onChange={(e) => setNewGuest({ ...newGuest, title: e.target.value })} className="w-full bg-[#151921] border border-white/10 rounded px-4 py-2 text-white focus:border-[#D4AF37] outline-none" placeholder="e.g. Creative Director" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Custom Slug (Optional)</label>
                                <input type="text" value={newGuest.slug} onChange={(e) => setNewGuest({ ...newGuest, slug: e.target.value })} className="w-full bg-[#151921] border border-white/10 rounded px-4 py-2 text-white focus:border-[#D4AF37] outline-none" placeholder="Leave blank to auto-generate" />
                                <p className="text-[10px] text-white/30 mt-1">Used in URL: /slug</p>
                            </div>
                            <button disabled={formLoading} type="submit" className="w-full bg-[#D4AF37] text-black py-3 font-medium rounded hover:bg-[#FBF5E5] transition-colors flex justify-center items-center gap-2 mt-6">
                                {formLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                                Generate Invitation
                            </button>
                        </form>
                    </div>

                    {/* Guest List */}
                    <div className="premium-glass rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 bg-white/[0.02]">
                                        <th className="p-4 text-xs tracking-widest uppercase text-white/40 font-normal">Guest</th>
                                        <th className="p-4 text-xs tracking-widest uppercase text-white/40 font-normal">Status</th>
                                        <th className="p-4 text-xs tracking-widest uppercase text-white/40 font-normal text-right">Invite Link</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {guests.length === 0 && !isLoading && (
                                        <tr><td colSpan={3} className="p-8 text-center text-white/40 font-light">No invites generated yet.</td></tr>
                                    )}
                                    {guests.map((g) => (
                                        <tr key={g.id} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="p-4">
                                                <p className="font-serif text-lg text-white">{g.name}</p>
                                                {g.title && <p className="text-xs text-[#D4AF37]">{g.title}</p>}
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] tracking-widest uppercase border ${g.status === 'attending' ? 'bg-green-500/10 border-green-500/30 text-green-400' :
                                                    g.status === 'declined' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
                                                        'bg-[#D4AF37]/10 border-[#D4AF37]/30 text-[#D4AF37]'
                                                    }`}>
                                                    {g.status}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <code className="bg-[#151921] px-2 py-1 rounded text-xs text-white/60">
                                                        /{g.slug}
                                                    </code>
                                                    <button
                                                        onClick={() => copyLink(g.slug)}
                                                        className="p-1.5 bg-white/5 hover:bg-white/10 rounded transition-colors"
                                                        title="Copy full link"
                                                    >
                                                        {copiedSlug === g.slug ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-white/60" />}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
