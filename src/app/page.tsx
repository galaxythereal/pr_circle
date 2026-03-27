'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [code, setCode] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      router.push(`/${code.trim().toLowerCase()}`);
    }
  };

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center p-4">
      {/* Background ambient lights */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7B2CBF] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00B4D8] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="glass-panel p-8 sm:p-12 text-center max-w-sm w-full relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 border-gradient-ring p-[2px] shadow-xl">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden relative">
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

        <h1 className="text-2xl font-serif text-gold-gradient mb-2">PR CIRCLE FORUM</h1>
        <p className="text-white/60 text-sm mb-8">Access your exclusive invitation</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter VIP Code (e.g., demo)"
              className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all text-center tracking-widest"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#D4AF37] hover:bg-[#F2DC99] text-black font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Access Invitation <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </main>
  );
}
