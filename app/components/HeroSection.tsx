export default function HeroSection() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-16">
      <div className="flex justify-between items-end mb-6 border-b border-stone-100 pb-4">
        <div className="space-y-0.5">
          <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-[#DC143C]">Registry 2026</p>
          <p className="text-[10px] md:text-xs font-bold text-[#1A1A1A] uppercase">The Nepal Top 10 Directory</p>
        </div>
        <div className="hidden sm:block text-right">
          <p className="text-[9px] text-stone-400 uppercase font-bold tracking-tighter">Verified Standards</p>
          <p className="text-[10px] font-black uppercase">Institutional Grade</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
        <div className="lg:col-span-8 relative h-[300px] sm:h-[400px] md:h-[550px] overflow-hidden bg-stone-50">
          <img 
            src="/2.png" 
            alt="Nepal Landscape" 
            className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-[18vw] lg:text-[12vw] font-black text-white/20 uppercase tracking-tighter leading-none">
              Nepal
            </h1>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.85] text-[#1A1A1A]">
            Discover <br />
            <span className="text-stone-300">The Best</span><span className="text-[#DC143C]">.</span>
          </h2>
          
          <div className="relative aspect-[4/5] w-full max-w-[200px] sm:max-w-[280px] overflow-hidden shadow-2xl self-start">
            <img 
              src="/1.png" 
              alt="Nepal Detail" 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-0 right-0 bg-[#DC143C] text-white p-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <p className="text-stone-500 text-xs md:text-sm leading-relaxed font-medium uppercase tracking-tight max-w-sm">
            An audited selection of the ten premier landmarks, 
            institutions, and culinary destinations.
          </p>
        </div>
      </div>
    </div>
  );
}