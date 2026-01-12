import Link from 'next/link';
import CategoryCard from './CategoryCard';
import NoResults from './NoResults';
import { Top10Item } from '../types';   

interface CategoryGridProps {
  data: Top10Item[];
}

export default function CategoryGrid({ data }: CategoryGridProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-16 py-20 w-full">
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-stone-400">
          Ranked Categories
        </h2>
        <div className="h-px bg-stone-100 flex-grow ml-8" />
      </div>

      {data.length === 0 ? (
        <NoResults />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200 border border-stone-200">
          {data.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </section>
  );
}