'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Guest } from '@/lib/supabase';

export default function RSVPForm({ guest }: { guest: Guest | { id: string; name: string; status: string } }) {
    const [status, setStatus] = useState<string>(guest.status);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleRSVP = async (newStatus: 'attending' | 'declined') => {
        setIsSubmitting(true);
        setError('');
        try {
            // In a real scenario we use supabase:
            if (guest.id !== 'mock') {
                const { error } = await supabase
                    .from('guests')
                    .update({ status: newStatus, updated_at: new Date().toISOString() })
                    .eq('id', guest.id);

                if (error) throw error;
            } else {
                // mock delay for demo
                await new Promise(r => setTimeout(r, 800));
            }
            setStatus(newStatus);
        } catch (err: any) {
            console.error(err);
            setError('Failed to update RSVP. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mt-8 space-y-4">
            <h3 className="text-xl font-light text-center text-white/90 mb-6">
                Will you be joining us?
            </h3>

            {error && (
                <p className="text-red-400 text-sm text-center bg-red-400/10 p-2 rounded">{error}</p>
            )}

            <AnimatePresence mode="wait">
                {status === 'pending' ? (
                    <motion.div
                        key="buttons"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <button
                            onClick={() => handleRSVP('attending')}
                            disabled={isSubmitting}
                            className="relative px-8 py-3 bg-white text-black font-semibold rounded-full overflow-hidden group transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] to-[#F2DC99] opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="relative flex items-center justify-center gap-2">
                                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                                Accept Invitation
                            </span>
                        </button>

                        <button
                            onClick={() => handleRSVP('declined')}
                            disabled={isSubmitting}
                            className="px-8 py-3 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-colors hover:border-white/40 disabled:opacity-50"
                        >
                            <span className="flex items-center justify-center gap-2">
                                <XCircle className="w-5 h-5" />
                                Regretfully Decline
                            </span>
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="response"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`p-6 rounded-2xl text-center backdrop-blur-md ${status === 'attending'
                                ? 'bg-green-500/10 border border-green-500/20 text-green-100'
                                : 'bg-white/5 border border-white/10 text-white/70'
                            }`}
                    >
                        {status === 'attending' ? (
                            <div className="space-y-2">
                                <CheckCircle2 className="w-10 h-10 text-green-400 mx-auto mb-2" />
                                <h4 className="text-xl font-medium text-white">We look forward to seeing you!</h4>
                                <p className="text-sm opacity-80">Your spot has been confirmed.</p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <h4 className="text-lg font-medium text-white">RSVP Declined</h4>
                                <p className="text-sm opacity-80">We are sorry you won't be able to make it this time.</p>
                                <button
                                    onClick={() => setStatus('pending')}
                                    className="mt-4 text-xs underline opacity-60 hover:opacity-100 transition-opacity"
                                >
                                    Change my response
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
