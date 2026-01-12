'use client';

interface SearchCardProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  resultsCount: number;
  tags: string[];
}

export default function SearchCard({
  searchQuery,
  onSearchChange,
  resultsCount,
  tags,
}: SearchCardProps) {
  const formattedCount = resultsCount < 10 ? `0${resultsCount}` : resultsCount;

  return (
    <div className="max-w-3xl mx-auto mt-16 mb-12 px-4 transition-all duration-700">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC143C]"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">
              Registry Index / 2026
            </span>
          </div>
          <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">
            Verified Results: {formattedCount}
          </span>
        </div>
        <div className="relative group">
          <input
            type="text"
            placeholder="Search by category or keyword..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent py-4 text-2xl font-medium tracking-tight outline-none placeholder:text-stone-200 text-[#1A1A1A] transition-all"
          />
          <div className="absolute bottom-0 left-0 h-[1px] bg-stone-200 w-full group-focus-within:bg-[#DC143C] group-focus-within:h-[2px] transition-all duration-500" />
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-300">
            Quick Filter
          </span>
          <div className="flex flex-wrap gap-4">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => onSearchChange(tag)}
                className="text-[11px] font-semibold text-stone-500 hover:text-[#DC143C] transition-colors relative group"
              >
                {tag}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#DC143C] transition-all group-hover:w-full" />
              </button>
            ))}
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="text-[11px] font-bold text-[#DC143C] uppercase tracking-tighter"
              >
                × Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}