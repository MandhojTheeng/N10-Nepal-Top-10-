'use client';

export default function FooterBadges() {
  const badges = [
    { 
      title: 'Verified Data', 
      desc: 'STRICT AUDIT',
      longDesc: 'All registry entries undergo a multi-layered verification process to ensure institutional accuracy and reliability.' 
    },
    { 
      title: 'Local Insights', 
      desc: 'DIRECT SOURCE',
      longDesc: 'Primary data collected directly from Kathmandu HQ, utilizing on-ground expertise and local cultural context.'
    },
    { 
      title: 'Expert Jury', 
      desc: 'PEER REVIEWED',
      longDesc: 'Our rankings are validated by a specialized panel of industry leaders and subject matter experts in Nepal.'
    },
    { 
      title: 'Monthly Updates', 
      desc: 'REGISTRY 2026',
      longDesc: 'Continuous monitoring of data points ensures the directory reflects the most current 2026 status and shifts.'
    }
  ];

  return (
    <footer className="w-full bg-white border-t border-stone-100 mt-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">
          <div className="lg:col-span-4 flex flex-col justify-start items-start lg:pr-16">
            <div className="relative">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#DC143C] block mb-2">
                Authority
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-5xl font-black uppercase tracking-tighter text-[#1A1A1A] leading-[0.8]">
                REG<br />
                <span className="text-stone-200">2026</span>
              </h2>
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-[1.5px] bg-[#DC143C]" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-stone-400">Standardized</span>
              </div>
              <p className="text-[11px] md:text-xs font-medium text-stone-500 uppercase tracking-tight leading-relaxed max-w-[280px]">
                The definitive institutional standard for ranking landmarks and excellence within the Federal Republic of Nepal.
              </p>
              <div className="pt-4 flex flex-col gap-1">
                <p className="text-[9px] font-black text-[#1A1A1A] uppercase tracking-[0.4em]">
                  Registry Index
                </p>
                <p className="text-[9px] font-bold text-stone-300 uppercase tracking-[0.4em]">
                  © Excellence 2026
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 bg-stone-100 gap-px border border-stone-100">
            {badges.map((badge, i) => (
              <div 
                key={i} 
                className="group relative p-8 md:p-12 bg-white hover:bg-[#1A1A1A] transition-all duration-500 ease-in-out overflow-hidden"
              >
                <div className="absolute -right-2 -top-2 text-6xl md:text-8xl font-black text-stone-100 opacity-[0.3] group-hover:text-white group-hover:opacity-[0.05] transition-all duration-500 pointer-events-none">
                  {i + 1}
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-[9px] font-black text-[#DC143C] uppercase tracking-[0.3em] mb-6 block">
                    Ref. 0{i + 1}
                  </span>

                  <h4 className="text-base md:text-lg font-bold uppercase tracking-tight text-[#1A1A1A] group-hover:text-white transition-colors duration-500 mb-2">
                    {badge.title}
                  </h4>
                  
                  <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest mb-4 group-hover:text-[#DC143C] transition-colors">
                    {badge.desc}
                  </p>

                  <p className="text-[11px] md:text-xs text-stone-400 group-hover:text-stone-500 leading-relaxed font-medium transition-colors">
                    {badge.longDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}