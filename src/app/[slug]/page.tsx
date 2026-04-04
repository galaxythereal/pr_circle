import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import RSVPForm from '@/components/RSVPForm';

export const revalidate = 60;

export default async function VIPInvitationPage(
    props: { params: Promise<{ slug: string }> }
) {
    const params = await props.params;
    const { slug } = params;

    let guest = null;
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your_supabase_project_url_here') {
        const { data } = await supabase.from('guests').select('*').eq('slug', slug).single();
        if (data) guest = data;
    }

    if (!guest) {
        if (slug === 'demo') {
            guest = { id: 'mock', slug: 'demo', name: 'Alexander Hamilton', title: 'Global Head of Communications', status: 'pending' };
        } else {
            return (
                <div className="min-h-screen flex items-center justify-center p-4 bg-[#0B0E14]">
                    <div className="premium-glass p-8 text-center max-w-md w-full">
                        <h1 className="font-serif text-2xl mb-4 text-[#D62828]">Access Denied</h1>
                        <p className="font-sans text-white/50 tracking-wide">Invalid or expired invitation credential.</p>
                    </div>
                </div>
            );
        }
    }

    return (
        <main className="min-h-[100dvh] bg-[#0B0E14] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">

            {/* Background Volumetric Lights */}
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] pr-circle-gradient rounded-full blur-[200px] opacity-10 mix-blend-screen pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#D4AF37] rounded-full blur-[150px] opacity-[0.03] mix-blend-screen pointer-events-none" />

            {/* Main VIP Ticket */}
            <div className="w-full max-w-[1000px] relative z-10 flex flex-col sm:flex-row shadow-[0_30px_100px_rgba(0,0,0,0.8)] rounded-xl overflow-hidden group">

                {/* Left Side: The Event Info (Darker Glass) */}
                <div className="relative flex-1 premium-glass p-8 sm:p-12 border-r-0 sm:border-r border-white/5 flex flex-col justify-between overflow-hidden">
                    {/* Subtle gold sheen on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

                    <div>
                        {/* PR Circle Custom Logo Container */}
                        <div className="inline-block mb-12">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] pr-circle-gradient relative">
                                <div className="absolute inset-0 rounded-full border border-dashed border-white/40 animate-[spin_20s_linear_infinite]" />
                                <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden relative shadow-inner">
                                    <Image src="/logo.jpg" alt="PR CIRCLE" fill className="object-cover scale-150" priority />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 relative z-10">
                            <p className="font-sans text-xs sm:text-sm tracking-[0.4em] text-[#D4AF37] uppercase">
                                An Exclusive Gathering
                            </p>

                            <h1 className="font-serif text-5xl sm:text-6xl text-white leading-tight">
                                YOU ARE<br />INVITED
                            </h1>

                            <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent" />

                            <div className="space-y-2 mt-8">
                                <h2 className="font-sans text-xl sm:text-2xl font-light text-white/90 tracking-widest uppercase">
                                    PR Circle Forum
                                </h2>
                                <p className="font-sans text-sm text-white/50 tracking-wider uppercase">
                                    Experience Sharing Platform
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 grid grid-cols-2 gap-8 relative z-10">
                        <div>
                            <p className="font-sans text-[10px] text-[#D4AF37] tracking-[0.2em] mb-2 uppercase">Date & Time</p>
                            <p className="font-sans text-white text-sm">WEDNESDAY</p>
                            <p className="font-serif text-2xl text-white my-1">8 April</p>
                            <p className="font-sans text-xs text-white/60 tracking-wider">10:00 AM - 7:30 PM</p>
                        </div>
                        <div>
                            <p className="font-sans text-[10px] text-[#D4AF37] tracking-[0.2em] mb-2 uppercase">Location</p>
                            <p className="font-sans text-white text-sm">Civic Education<br />Center</p>
                            <p className="font-sans text-xs text-white/60 tracking-wider mt-2">Al Gezira</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: The VIP Pass Stub (Lighter Glass) */}
                <div className="relative w-full sm:w-[400px] bg-[#151921]/90 backdrop-blur-3xl p-8 sm:p-10 flex flex-col justify-between border-l border-white/5 ticket-cutout">

                    <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                        <div className="w-16 h-16 border border-[#D4AF37] rounded-full flex items-center justify-center">
                            <span className="font-serif text-[#D4AF37] text-lg">VIP</span>
                        </div>
                    </div>

                    <div className="relative z-10 mt-12 sm:mt-0 flex-grow flex flex-col justify-center">
                        <p className="font-sans text-[10px] text-white/40 tracking-[0.3em] uppercase mb-8">
                            Guest Credential // NO. 00{Math.floor(Math.random() * 900) + 100}
                        </p>

                        <div className="mb-8">
                            <h3 className="font-serif text-5xl sm:text-6xl text-white leading-tight break-words">
                                {guest.name}
                            </h3>
                            {guest.title && (
                                <p className="font-sans text-base text-[#D4AF37] tracking-wider mt-6 leading-relaxed uppercase">
                                    {guest.title}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 relative z-10">
                        <RSVPForm guest={guest} />
                    </div>

                    {/* Aesthetic barcode at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 scanline opacity-30 pointer-events-none" />
                </div>
            </div>
        </main>
    );
}
