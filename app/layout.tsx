import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'N10 — The Definitive Nepal Rankings',
  description: 'A curated directory of excellence in Nepal: Places, Education, and Lifestyle.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FDFCFB] text-[#1A1A1A] min-h-screen flex flex-col antialiased">
        <nav className="sticky top-0 z-50 w-full bg-white border-b border-stone-100 px-6 md:px-16">
          <div className="max-w-7xl mx-auto h-24 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-[#DC143C] flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-black tracking-tighter">N10</span>
              </div>
              <div className="flex flex-col border-l border-stone-200 pl-6 py-1">
                <span className="text-[16px] font-black uppercase tracking-normal text-[#1A1A1A] leading-none">
                  Nepal Top 10
                </span>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.1em] mt-1.5 leading-none">
                  The Standard of Quality
                </span>
              </div>
            </Link>
            <div className="flex items-center gap-6 md:gap-12">
              <div className="hidden md:flex items-center gap-8">
                <Link href="/about" className="text-[11px] font-black uppercase tracking-widest text-stone-900 hover:text-[#DC143C] transition-colors">
                  Criteria
                </Link>
                <Link href="/contact" className="text-[11px] font-black uppercase tracking-widest text-stone-900 hover:text-[#DC143C] transition-colors">
                  Contact
                </Link>
              </div>
              <Link 
                href="/submit" 
                className="bg-[#1A1A1A] text-white px-6 md:px-8 py-3 md:py-3.5 text-[11px] font-black uppercase tracking-widest hover:bg-[#DC143C] transition-all duration-300 shadow-sm"
              >
                Submit
              </Link>
            </div>
          </div>
        </nav>

        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-[#1A1A1A] text-white pt-24 pb-12 px-6 md:px-16 mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-20 border-b border-stone-800">
              <div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-6 leading-none">
                  Seen a hidden <span className="text-[#DC143C]">Gem?</span>
                </h2>
                <p className="text-stone-400 text-lg font-medium max-w-md">
                  Help us document excellence. Nominate a place, college, or service that deserves to be in the Top 10.
                </p>
              </div>
              <div className="flex items-start lg:justify-end">
                <Link 
                  href="/submit" 
                  className="group flex items-center gap-4 border border-stone-700 px-8 py-5 hover:bg-white hover:text-black transition-all duration-500"
                >
                  <span className="text-xs font-black uppercase tracking-[0.2em]">Start Nomination</span>
                  <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 py-20">
              <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-5 h-5 bg-[#DC143C]" />
                  <span className="font-black uppercase tracking-tighter text-xl italic">N10.</span>
                </div>
                <p className="text-stone-500 text-xs leading-relaxed uppercase tracking-widest font-bold">
                  The Peak of <br /> Quality in Nepal.
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#DC143C] mb-8">Directory</h4>
                <ul className="space-y-4 text-[11px] font-bold uppercase tracking-tight text-stone-400">
                  <li><Link href="/directory/cafes" className="hover:text-white transition-colors">Best Cafes</Link></li>
                  <li><Link href="/directory/colleges" className="hover:text-white transition-colors">Top Colleges</Link></li>
                  <li><Link href="/directory/heritage" className="hover:text-white transition-colors">Heritage Stays</Link></li>
                  <li><Link href="/directory/tech" className="hover:text-white transition-colors">Tech Hubs</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#003893] mb-8">Company</h4>
                <ul className="space-y-4 text-[11px] font-bold uppercase tracking-tight text-stone-400">
                  <li><Link href="/about" className="hover:text-white transition-colors">Our Criteria</Link></li>
                  <li><Link href="/methodology" className="hover:text-white transition-colors">Methodology</Link></li>
                  <li><Link href="/press" className="hover:text-white transition-colors">Press Inquiries</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-500 mb-8">Updates</h4>
                <p className="text-[11px] text-stone-500 mb-6 font-bold uppercase tracking-tight">Monthly Curated Excellence.</p>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="EMAIL@DOMAIN.COM" 
                    className="w-full bg-transparent border-b border-stone-700 py-2 text-[10px] font-black outline-none focus:border-[#DC143C] transition-all text-white placeholder:text-stone-700 uppercase"
                  />
                </div>
              </div>
            </div>
            <div className="pt-12 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-6">
                <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-stone-600">
                  © {new Date().getFullYear()} Mandhoj Theeng
                </span>
                <div className="h-3 w-px bg-stone-800 hidden md:block" />
                <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-stone-600">
                  Kathmandu, NP
                </span>
              </div>

              <div className="flex gap-10 text-[9px] font-black uppercase tracking-tight text-stone-500">
                <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
                <Link href="#" className="hover:text-white transition-colors">Twitter / X</Link>
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}