import Link from 'next/link';
import { Top10Item } from '../types';

interface CategoryCardProps {
  category: Top10Item;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/top/${category.id}`}
      className="group bg-white p-10 md:p-12 hover:bg-[#1A1A1A] transition-all duration-500 ease-in-out relative overflow-hidden"
    >
      <div className="absolute -right-4 -top-4 text-9xl font-black text-stone-50 opacity-[0.03] group-hover:text-white group-hover:opacity-[0.05] transition-all">
        {category.id}
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <span className="text-[10px] font-black text-[#DC143C] uppercase tracking-widest mb-12 block">
          Vol. 0{category.id}
        </span>

        <h3 className="text-3xl font-bold mb-6 tracking-tight group-hover:text-white transition-colors">
          {category.title}
        </h3>

        <p className="text-stone-500 group-hover:text-stone-400 text-sm leading-relaxed mb-12 flex-grow line-clamp-2">
          {category.description}
        </p>

        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest group-hover:text-white transition-colors">
          <span className="h-px w-8 bg-[#DC143C]" />
          Explore Ranking
        </div>
      </div>
    </Link>
  );
}