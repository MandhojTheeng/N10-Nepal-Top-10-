'use client';

import { useState, useMemo } from 'react';
import top10Data from './data/nepal-top10.json';
import HeroSection from './components/HeroSection';
import SearchCard from './components/SearchCard';
import CategoryGrid from './components/CategoryGrid';
import FooterBadges from './components/FooterBadges';
import { Top10Item } from './types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = (top10Data as Top10Item[]).filter((cat) =>
    cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const dynamicTags = useMemo(() => {
    return (top10Data as Top10Item[]).map(cat => {
      const parts = cat.title.split(' ');
      return parts[3] || parts[2]; 
    }).filter((value, index, self) => self.indexOf(value) === index).slice(0, 6);
  }, []);

  return (
    <div className="flex flex-col antialiased bg-white selection:bg-[#DC143C] selection:text-white min-h-screen">
      
      <section className="w-full pt-8 md:pt-12 pb-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <HeroSection />
        </div>
      </section>

      <section className="w-full bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <SearchCard
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            resultsCount={filteredData.length}
            tags={dynamicTags}
          />
        </div>
      </section>

      <main className="pt-8 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <CategoryGrid data={filteredData} />
        </div>
      </main>

      <FooterBadges />
    </div>
  );
}