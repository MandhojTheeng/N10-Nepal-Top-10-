'use client';

import React, { useState } from 'react';

export default function SubmitNomination() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "<YOUR_ACCESS_KEY_HERE>");

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    }).then((res) => res.json());

    if (res.success) setSubmitted(true);
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#FDFCFB] animate-in fade-in duration-700">
        <div className="w-24 h-24 bg-[#DC143C] flex items-center justify-center mb-8 rotate-3 shadow-xl">
           <span className="text-white text-4xl font-black">✓</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-center leading-[0.8]">Received.</h1>
        <p className="text-stone-400 mt-6 font-bold uppercase tracking-[0.2em] text-[10px] text-center">The N10 Board will review your entry.</p>
        <button onClick={() => window.location.reload()} className="mt-12 px-10 py-4 border-2 border-black hover:bg-black hover:text-white transition-all text-[10px] font-black uppercase tracking-widest">
          Submit Another List
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FDFCFB] text-[#1A1A1A]">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-stone-50/50 -z-10 hidden xl:block border-l border-stone-100" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-24 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5 lg:sticky lg:top-24 h-fit">
            <div className="space-y-6">
              <span className="text-[#DC143C] text-[10px] font-black uppercase tracking-[0.5em] block">
                Nomination Portal
              </span>
              <h1 className="text-[15vw] lg:text-[7rem] font-black tracking-tighter uppercase leading-[0.8] mb-8">
                Share <br /> 
                Your <br />
                <span className="text-[#DC143C]">Top 10.</span>
              </h1>
              <p className="text-stone-500 text-sm md:text-base font-medium leading-relaxed max-w-sm">
                We believe quality is recognized by the community. Submit your curated list to help shape the standard of excellence in Nepal.
              </p>
              
              <div className="inline-flex items-center gap-4 py-8 border-t border-stone-200 mt-8 w-full">
                <div className="w-2.5 h-2.5 rounded-full bg-[#DC143C] animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Accepting Submissions 2024/25</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 mt-8 lg:mt-0">
            <form onSubmit={handleSubmit} className="space-y-24">
              <section>
                <div className="flex items-center gap-4 mb-12">
                  <span className="text-[10px] font-black bg-black text-white px-3 py-1.5">01</span>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em]">Contributor Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                  <div className="group relative">
                    <label className="text-[9px] font-black uppercase tracking-widest text-stone-400 mb-1 block">Full Name</label>
                    <input required name="name" type="text" placeholder="REQUIRED" className="w-full bg-transparent border-b-2 border-stone-200 py-2 outline-none focus:border-[#DC143C] transition-all text-lg font-bold uppercase placeholder:text-stone-100" />
                  </div>
                  <div className="group relative">
                    <label className="text-[9px] font-black uppercase tracking-widest text-stone-400 mb-1 block">Email</label>
                    <input required name="email" type="email" placeholder="REQUIRED" className="w-full bg-transparent border-b-2 border-stone-200 py-2 outline-none focus:border-[#DC143C] transition-all text-lg font-bold uppercase placeholder:text-stone-100" />
                  </div>
                </div>
              </section>
              <section>
                <div className="flex items-center gap-4 mb-12">
                  <span className="text-[10px] font-black bg-black text-white px-3 py-1.5">02</span>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em]">The Subject</h3>
                </div>
                <div className="relative">
                  <input required name="category" type="text" placeholder="E.G. BEST BOUTIQUE HOTELS" className="w-full bg-transparent border-b-2 border-stone-200 pb-6 outline-none focus:border-[#DC143C] transition-all text-3xl md:text-5xl font-black uppercase tracking-tighter placeholder:text-stone-100" />
                </div>
              </section>
              <section>
                <div className="flex items-center gap-4 mb-12">
                  <span className="text-[10px] font-black bg-[#DC143C] text-white px-3 py-1.5">03</span>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em]">The Rankings</h3>
                </div>
                
                <div className="border-t border-stone-200">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="group flex items-center border-b border-stone-200 hover:bg-white transition-colors">
                      <div className="w-16 h-16 flex items-center justify-center font-black italic text-stone-200 group-hover:text-[#DC143C] transition-colors text-sm">
                        {(i + 1).toString().padStart(2, '0')}
                      </div>
                      <input 
                        required 
                        name={`Rank_${i + 1}`} 
                        type="text" 
                        placeholder="ENTER NOMINEE NAME" 
                        className="flex-grow bg-transparent px-4 py-4 outline-none text-[12px] font-black uppercase tracking-widest placeholder:text-stone-200"
                      />
                    </div>
                  ))}
                </div>
              </section>
              <div className="pt-10">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="group relative w-full overflow-hidden bg-[#1A1A1A] text-white py-10 text-[11px] font-black uppercase tracking-[0.6em] transition-all hover:bg-[#DC143C]"
                >
                  <span className="relative z-10">
                    {isSubmitting ? 'Transmitting...' : 'Complete Submission'}
                  </span>
                </button>
                <p className="text-[9px] text-stone-400 mt-6 text-center font-bold uppercase tracking-[0.2em]">
                  Formal submission to the editorial board.
                </p>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}