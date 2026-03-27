'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Guest } from '@/lib/supabase';

export default function RSVPForm({ guest }: { guest: Guest | { id: string; name: string; status: string } }) {
    const [status, setStatus] = useState<string>(guest.status);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hoveredButton, setHoveredButton] = useState<string | null>(null);

    const handleRSVP = async (newStatus: 'attending' | 'declined') => {
        setIsSubmitting(true);
        try {
            if (guest.id !== 'mock') {
                await supabase
                    .from('guests')
                    .update({ status: newStatus, updated_at: new Date().toISOString() })
                    .eq('id', guest.id);
            } else {
                await new Promise(r => setTimeout(r, 1200));
            }
            setStatus(newStatus);
        } catch (err: any) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full mt-4 pt-6 border-t border-white/10">

            <AnimatePresence mode="wait">
                {status === 'pending' ? (
                    <motion.div
                        key="actions"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, filter: 'blur(10px)' }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <button
                            onClick={() => handleRSVP('attending')}
                            disabled={isSubmitting}
                            className="w-full sm:w-auto px-6 py-2.5 bg-[#D4AF37] hover:bg-[#FBF5E5] text-[#0B0E14] font-sans font-semibold tracking-widest text-xs transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-sm"
                        >
                            {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin text-[#0B0E14]" /> : null}
                            CONFIRM ATTENDANCE
                        </button>

                        <button
                            onClick={() => handleRSVP('declined')}
                            disabled={isSubmitting}
                            className="relative w-full sm:w-auto px-6 py-2.5 border border-white/20 hover:border-white/50 transition-colors duration-300 rounded-sm disabled:opacity-50 text-white/60 hover:text-white font-sans text-xs tracking-widest flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                            REGRETFULLY DECLINE
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="confirmed"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        {status === 'attending' ? (
                            <div className="space-y-3">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 mb-2">
                                    <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h4 className="font-serif text-xl text-gold-light">Access Granted</h4>
                                <p className="font-sans text-sm text-white/50 tracking-wide">We eagerly anticipate your arrival.</p>
                            </div>
                        ) : (
                            <div className="space-y-3 opacity-60">
                                <h4 className="font-sans tracking-widest text-sm text-white">INVITATION DECLINED</h4>
                                <p className="font-sans text-xs tracking-wide">Thank you for letting us know.</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
