import top10Data from './../../data/nepal-top10.json';
import { notFound } from 'next/navigation';
import Link from 'next/link';

type Top10Item = {
  id: number;
  title: string;
  description: string;
  items: Array<{ rank: number; name: string; location: string; note: string }>;
};

export async function generateStaticParams() {
  return (top10Data as Top10Item[]).map((item) => ({
    id: item.id.toString(),
  }));
}

export default async function TopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const category = (top10Data as Top10Item[]).find(
    (c) => c.id === parseInt(id)
  );

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] selection:bg-[#DC143C] selection:text-white pb-12">
      
      <header className="pt-16 pb-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-16">
          <div className="border-b border-stone-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[10px] font-black text-[#DC143C] uppercase tracking-[0.4em] block mb-3">
                Official Registry
              </span>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-5">
                {category.title}
              </h1>
              <p className="text-sm md:text-base text-stone-600 font-medium leading-relaxed max-w-xl">
                {category.description}
              </p>
            </div>
            <div className="hidden lg:block text-right">
              <span className="text-[48px] font-black text-stone-100 leading-none tracking-tighter">
                0{category.id}
              </span>
            </div>
          </div>
        </div>
      </header>

     
      <main className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-stone-200 border border-stone-200 overflow-hidden shadow-sm">
          {category.items.map((item) => (
            <div 
              key={item.rank}
              className="group relative bg-white p-6 md:p-8 flex flex-col justify-between min-h-[320px] lg:aspect-[3/4] transition-all duration-300 hover:z-10 hover:shadow-xl"
            >
            
              <div className="flex justify-between items-start">
                <span className="text-2xl font-black text-stone-300 group-hover:text-[#DC143C] transition-colors duration-300">
                  {item.rank < 10 ? `0${item.rank}` : item.rank}
                </span>
                <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest text-right">
                  {item.location}
                </span>
              </div>

             
              <div className="space-y-4">
                <h2 className="text-[16px] font-extrabold uppercase tracking-tight text-[#1A1A1A] group-hover:text-[#DC143C] transition-colors leading-tight">
                  {item.name}
                </h2>
                <div className="w-5 h-[2px] bg-[#DC143C]/10 group-hover:w-full group-hover:bg-[#DC143C] transition-all duration-500" />
                <p className="text-[12px] text-stone-600 font-medium leading-[1.6] line-clamp-5">
                  {item.note}
                </p>
              </div>

             
              <div className="pt-4 border-t border-stone-50">
                <span className="text-[8px] font-black text-stone-300 uppercase tracking-widest">
                  Verified Data
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="max-w-[1400px] mx-auto px-6 md:px-16 mt-12">
        <div className="flex justify-center pt-8 border-t border-stone-100">
          <Link 
            href="/"
            className="group relative inline-flex items-center justify-center px-10 py-4 border border-stone-200 bg-white overflow-hidden transition-all duration-300 hover:border-[#DC143C]"
          >
            <div className="absolute inset-0 bg-[#DC143C] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#1A1A1A] group-hover:text-white transition-colors duration-500">
                Return to Index
              </span>
              <span className="text-[#1A1A1A] group-hover:text-white text-xs group-hover:translate-x-1 transition-all">
                →
              </span>
            </div>
          </Link>
        </div>
      </footer>
    </div>
  );
}