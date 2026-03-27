import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import RSVPForm from '@/components/RSVPForm';

// Revalidate occasionally, or keep it dynamic
export const revalidate = 60; // seconds

export default async function VIPInvitationPage(
    props: { params: Promise<{ slug: string }> }
) {
    const params = await props.params;
    const { slug } = params;

    // Try to fetch guest. For demo, if not found, we fallback to a mock so UI is reviewable!
    let guest = null;

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your_supabase_project_url_here') {
        const { data } = await supabase.from('guests').select('*').eq('slug', slug).single();
        if (data) guest = data;
    }

    // Fallback for demo purposes
    if (!guest) {
        if (slug === 'demo') {
            guest = { id: 'mock', slug: 'demo', name: 'Germien Amer', title: 'Corporate Communication Expert', status: 'pending' };
        } else {
            return (
                <div className="min-h-screen flex items-center justify-center p-4">
                    <div className="glass-panel p-8 text-center max-w-md w-full">
                        <h1 className="text-2xl mb-4 text-red-300">Invitation Not Found</h1>
                        <p className="text-white/60">We could not find a VIP invitation for this link. Please check the URL.</p>
                    </div>
                </div>
            );
        }
    }

    return (
        <main className="min-h-[100dvh] flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">

            {/* Background ambient lights based on the PR circle gradient */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7B2CBF] rounded-full blur-[150px] opacity-20 pointer-events-none transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00B4D8] rounded-full blur-[150px] opacity-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3" />

            <div className="w-full max-w-2xl relative z-10 perspective-1000">
                <div className="glass-panel p-8 sm:p-12 relative overflow-hidden group">

                    {/* Subtle gold border glow */}
                    <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none group-hover:border-[#D4AF37]/30 transition-colors duration-700" />

                    {/* Logo Section */}
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 border-gradient-ring p-[2px] shadow-2xl">
                            <div className="w-full h-full bg-white rounded-full flex items-center justify-center relative overflow-hidden">
                                <Image
                                    src="/logo.jpg"
                                    alt="PR CIRCLE"
                                    fill
                                    className="object-contain p-2"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    <div className="text-center space-y-6">
                        <p className="uppercase tracking-[0.3em] text-xs sm:text-sm text-[#D4AF37] font-semibold">
                            Exclusive Access
                        </p>

                        <h1 className="text-4xl sm:text-6xl font-serif text-gold-gradient tracking-wide">
                            YOU ARE INVITED
                        </h1>

                        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-8" />

                        <div className="space-y-2">
                            <p className="text-lg sm:text-xl font-light text-white/80">
                                To join distinguished leaders at the
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-wider text-white">
                                PR CIRCLE FORUM
                            </h2>
                        </div>

                        <div className="py-6 px-4 bg-black/20 rounded-xl my-8 border border-white/5 backdrop-blur-sm">
                            <p className="text-white/60 text-sm uppercase tracking-widest mb-2">Guest of Honor</p>
                            <h3 className="text-2xl sm:text-4xl font-serif text-white">{guest.name}</h3>
                            {guest.title && <p className="text-white/70 mt-2 font-light">{guest.title}</p>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-md mx-auto my-10">
                            <div className="flex items-start gap-4 p-4 border border-white/10 rounded-xl bg-white/5">
                                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-medium text-sm">WEDNESDAY</h4>
                                    <p className="text-white/70 text-sm">8 April</p>
                                    <p className="text-[#D4AF37] text-xs mt-1">11:00 AM - 6:00 PM</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 border border-white/10 rounded-xl bg-white/5">
                                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-medium text-sm">LOCATION</h4>
                                    <p className="text-white/70 text-sm text-balance">Civic Education Center</p>
                                    <p className="text-[#D4AF37] text-xs mt-1">Al Gezira</p>
                                </div>
                            </div>
                        </div>

                        {/* VIP Badge icon */}
                        <div className="inline-flex flex-col items-center justify-center space-y-2 mt-4 mb-4">
                            <div className="w-12 h-12 border border-[#D4AF37]/40 rounded-full flex items-center justify-center bg-[#D4AF37]/10">
                                <span className="text-[#D4AF37] text-[10px] font-bold tracking-[0.2em]">VIP</span>
                            </div>
                        </div>

                        <RSVPForm guest={guest} />

                    </div>
                </div>
            </div>

            <p className="mt-12 text-white/30 text-xs tracking-widest uppercase">
                PR CIRCLE EXPERIENCE SHARING PLATFORM
            </p>
        </main>
    );
}
